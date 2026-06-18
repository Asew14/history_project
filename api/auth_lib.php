<?php
/* ===================================================================
   Сессии и помощники авторизации.
   Подключается всеми эндпоинтами, которым нужно знать о пользователе.
   =================================================================== */

require_once __DIR__ . '/db.php';

// Запускаем сессию один раз (cookie HttpOnly, действует в пределах сайта).
function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
        'path'     => '/',
    ]);
    session_start();
}

// Текущий пользователь или null. Забаненный считается «вышедшим».
function current_user(): ?array
{
    start_session();
    if (empty($_SESSION['uid'])) {
        return null;
    }
    $stmt = db()->prepare("SELECT id, username, is_admin, is_banned FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['uid']]);
    $u = $stmt->fetch();
    if (!$u || (int) $u['is_banned'] === 1) {
        // Бан или удалённый аккаунт — сбрасываем сессию.
        $_SESSION = [];
        return null;
    }
    return [
        'id'       => (int) $u['id'],
        'username' => $u['username'],
        'isAdmin'  => ((int) $u['is_admin']) === 1,
    ];
}

// Аккуратно отдаём JSON-ошибку и выходим.
function api_fail(string $msg, int $code = 400): void
{
    http_response_code($code);
    echo json_encode(['error' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}

// Требует залогиненного пользователя, иначе 401.
function require_login(): array
{
    $u = current_user();
    if (!$u) {
        api_fail('Нужно войти в аккаунт.', 401);
    }
    return $u;
}

// Требует администратора, иначе 403.
function require_admin(): array
{
    $u = require_login();
    if (empty($u['isAdmin'])) {
        api_fail('Доступно только администратору.', 403);
    }
    return $u;
}

// Читает тело запроса как JSON (для login/register/admin-действий).
function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === '' || $raw === false) {
        return [];
    }
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

// Длина строки в символах: mb_strlen, если расширение есть, иначе по UTF-8.
function ulen(string $s): int
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($s, 'UTF-8');
    }
    $n = preg_match_all('/./us', $s);
    return $n === false ? strlen($s) : $n;
}
