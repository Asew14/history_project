<?php
/* ===================================================================
   Авторизация.
     GET  api/auth.php                 — кто я сейчас (или null)
     POST api/auth.php {action:register, username, password}
     POST api/auth.php {action:login,    username, password}
     POST api/auth.php {action:logout}
   Тело POST — JSON.
   =================================================================== */

require_once __DIR__ . '/auth_lib.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method === 'GET') {
        echo json_encode(['user' => current_user()], JSON_UNESCAPED_UNICODE);
        exit;
    }
    if ($method === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
    if ($method !== 'POST') {
        api_fail('Метод не поддерживается.', 405);
    }

    $body   = read_json_body();
    $action = $body['action'] ?? '';

    switch ($action) {
        case 'register': do_register($body); break;
        case 'login':    do_login($body);    break;
        case 'logout':   do_logout();        break;
        default:         api_fail('Неизвестное действие.');
    }
} catch (Throwable $e) {
    api_fail('Ошибка сервера: ' . $e->getMessage(), 500);
}

function do_register(array $body): void
{
    start_session();
    $username = trim((string) ($body['username'] ?? ''));
    $password = (string) ($body['password'] ?? '');

    if (ulen($username) < 3 || ulen($username) > 24) {
        api_fail('Логин должен быть от 3 до 24 символов.');
    }
    if (!preg_match('/^[\w@.\-]+$/u', $username)) {
        api_fail('Логин: буквы, цифры, @ . - _ и без пробелов.');
    }
    if (ulen($password) < 4) {
        api_fail('Пароль должен быть не короче 4 символов.');
    }

    $pdo = db();
    $exists = $pdo->prepare("SELECT 1 FROM users WHERE username = ?");
    $exists->execute([$username]);
    if ($exists->fetch()) {
        api_fail('Такой логин уже занят.', 409);
    }

    $ins = $pdo->prepare("INSERT INTO users (username, pass_hash) VALUES (?, ?)");
    $ins->execute([$username, password_hash($password, PASSWORD_DEFAULT)]);
    $_SESSION['uid'] = (int) $pdo->lastInsertId();

    echo json_encode(['user' => current_user()], JSON_UNESCAPED_UNICODE);
}

function do_login(array $body): void
{
    start_session();
    $username = trim((string) ($body['username'] ?? ''));
    $password = (string) ($body['password'] ?? '');

    $stmt = db()->prepare("SELECT id, pass_hash, is_banned FROM users WHERE username = ?");
    $stmt->execute([$username]);
    $u = $stmt->fetch();

    if (!$u || !password_verify($password, $u['pass_hash'])) {
        api_fail('Неверный логин или пароль.', 401);
    }
    if ((int) $u['is_banned'] === 1) {
        api_fail('Этот аккаунт заблокирован.', 403);
    }

    $_SESSION['uid'] = (int) $u['id'];
    echo json_encode(['user' => current_user()], JSON_UNESCAPED_UNICODE);
}

function do_logout(): void
{
    start_session();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
    }
    session_destroy();
    echo json_encode(['user' => null]);
}
