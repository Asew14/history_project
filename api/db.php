<?php
require_once __DIR__ . '/config.php';

/* ===================================================================
   Подключение к SQLite + создание таблицы + посев начальных данных.
   db() возвращает один общий экземпляр PDO на запрос.
   =================================================================== */

function db()
{
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    if (!is_dir(DATA_DIR)) {
        @mkdir(DATA_DIR, 0775, true);
    }

    $pdo = new PDO('sqlite:' . DB_FILE);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    // WAL ускоряет одновременное чтение/запись.
    try { $pdo->exec('PRAGMA journal_mode = WAL;'); } catch (Throwable $e) {}

    init_schema($pdo);
    return $pdo;
}

function init_schema(PDO $pdo)
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS places (
        id          TEXT PRIMARY KEY,
        region      TEXT NOT NULL,
        zone        TEXT,
        cat         TEXT,
        name        TEXT NOT NULL,
        short       TEXT,
        descr       TEXT,
        addr        TEXT,
        tip         TEXT,
        lat         REAL NOT NULL,
        lng         REAL NOT NULL,
        images      TEXT,
        tags        TEXT,
        tags2       TEXT,
        is_user     INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    )");

    // Миграция для баз, созданных до появления зон.
    ensure_column($pdo, 'places', 'zone', 'TEXT');
    // Кто добавил место (для личного кабинета и прав на удаление).
    ensure_column($pdo, 'places', 'user_id', 'INTEGER');
    ensure_column($pdo, 'places', 'author', 'TEXT');

    // Таблица пользователей (регистрация, бан, права администратора).
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        username    TEXT NOT NULL UNIQUE,
        pass_hash   TEXT NOT NULL,
        is_admin    INTEGER NOT NULL DEFAULT 0,
        is_banned   INTEGER NOT NULL DEFAULT 0,
        created_at  TEXT NOT NULL DEFAULT (datetime('now'))
    )");

    // Первый администратор root/root — создаётся один раз.
    $hasRoot = (int) $pdo->query("SELECT COUNT(*) FROM users WHERE username = " . $pdo->quote(ROOT_LOGIN))->fetchColumn();
    if ($hasRoot === 0) {
        $ins = $pdo->prepare("INSERT INTO users (username, pass_hash, is_admin) VALUES (?, ?, 1)");
        $ins->execute([ROOT_LOGIN, password_hash(ROOT_PASSWORD, PASSWORD_DEFAULT)]);
    }

    // Посев начальных мест только при первом запуске (пустая таблица).
    $count = (int) $pdo->query("SELECT COUNT(*) FROM places")->fetchColumn();
    if ($count === 0) {
        seed_places($pdo);
    }
}

function seed_places(PDO $pdo)
{
    $seed = require __DIR__ . '/seed.php';
    $stmt = $pdo->prepare(
        "INSERT INTO places
            (id, region, zone, cat, name, short, descr, addr, tip, lat, lng, images, tags, tags2, is_user)
         VALUES
            (:id, :region, :zone, :cat, :name, :short, :descr, :addr, :tip, :lat, :lng, :images, :tags, :tags2, 0)"
    );
    foreach ($seed as $p) {
        $stmt->execute([
            ':id'     => $p['id'],
            ':region' => $p['region'],
            ':zone'   => $p['zone'] ?? '',
            ':cat'    => $p['cat'],
            ':name'   => $p['name'],
            ':short'  => $p['short'],
            ':descr'  => $p['long'],
            ':addr'   => $p['addr'] ?? '',
            ':tip'    => $p['tip'] ?? '',
            ':lat'    => $p['lat'],
            ':lng'    => $p['lng'],
            ':images' => json_encode($p['img'] ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            ':tags'   => $p['tags'] ?? null,
            ':tags2'  => $p['tags2'] ?? null,
        ]);
    }
}

// Добавляет колонку в таблицу, если её ещё нет (мягкая миграция).
function ensure_column(PDO $pdo, string $table, string $col, string $type): void
{
    $cols = $pdo->query("PRAGMA table_info($table)")->fetchAll();
    foreach ($cols as $c) {
        if ($c['name'] === $col) {
            return;
        }
    }
    $pdo->exec("ALTER TABLE $table ADD COLUMN $col $type");
}
