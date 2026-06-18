<?php
/* ===================================================================
   Админ-панель (только для администратора).
     GET  api/admin.php                 — список всех пользователей
     POST api/admin.php {action, userId}
          action: ban | unban | makeAdmin | removeAdmin
   Удаление мест («новостей») делается через api/places.php (DELETE) —
   администратор может удалить любое место.
   =================================================================== */

require_once __DIR__ . '/auth_lib.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'];

try {
    $me = require_admin();

    if ($method === 'GET') {
        list_users();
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
    $userId = (int) ($body['userId'] ?? 0);
    if ($userId <= 0) {
        api_fail('Не указан пользователь.');
    }

    $pdo  = db();
    $stmt = $pdo->prepare("SELECT id, username, is_admin, is_banned FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $target = $stmt->fetch();
    if (!$target) {
        api_fail('Пользователь не найден.', 404);
    }

    $isRoot = ($target['username'] === ROOT_LOGIN);
    $isSelf = ((int) $target['id'] === (int) $me['id']);

    switch ($action) {
        case 'ban':
            if ($isRoot) api_fail('Главного администратора нельзя заблокировать.', 403);
            if ($isSelf) api_fail('Нельзя заблокировать самого себя.', 403);
            $pdo->prepare("UPDATE users SET is_banned = 1 WHERE id = ?")->execute([$userId]);
            break;
        case 'unban':
            $pdo->prepare("UPDATE users SET is_banned = 0 WHERE id = ?")->execute([$userId]);
            break;
        case 'makeAdmin':
            $pdo->prepare("UPDATE users SET is_admin = 1 WHERE id = ?")->execute([$userId]);
            break;
        case 'removeAdmin':
            if ($isRoot) api_fail('У главного администратора нельзя забрать права.', 403);
            if ($isSelf) api_fail('Нельзя забрать права у самого себя.', 403);
            $pdo->prepare("UPDATE users SET is_admin = 0 WHERE id = ?")->execute([$userId]);
            break;
        default:
            api_fail('Неизвестное действие.');
    }

    list_users();
} catch (Throwable $e) {
    api_fail('Ошибка сервера: ' . $e->getMessage(), 500);
}

function list_users(): void
{
    $rows = db()->query(
        "SELECT u.id, u.username, u.is_admin, u.is_banned, u.created_at,
                (SELECT COUNT(*) FROM places p WHERE p.user_id = u.id) AS places_count
         FROM users u ORDER BY u.is_admin DESC, u.id ASC"
    )->fetchAll();

    $out = array_map(function ($r) {
        return [
            'id'          => (int) $r['id'],
            'username'    => $r['username'],
            'isAdmin'     => ((int) $r['is_admin']) === 1,
            'isBanned'    => ((int) $r['is_banned']) === 1,
            'isRoot'      => $r['username'] === ROOT_LOGIN,
            'placesCount' => (int) $r['places_count'],
            'createdAt'   => $r['created_at'],
        ];
    }, $rows);

    echo json_encode(['users' => $out], JSON_UNESCAPED_UNICODE);
}
