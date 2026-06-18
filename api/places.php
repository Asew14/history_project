<?php
/* ===================================================================
   REST-эндпоинт для мест.
     GET    api/places.php            — список всех мест (JSON-массив)
     POST   api/places.php            — добавить место (multipart/form-data)
     DELETE api/places.php?id=u-...    — удалить пользовательское место
   =================================================================== */

require_once __DIR__ . '/auth_lib.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'];

try {
    switch ($method) {
        case 'GET':    handle_get();    break;
        case 'POST':   handle_post();   break;
        case 'DELETE': handle_delete(); break;
        case 'OPTIONS': http_response_code(204); break;
        default:
            fail('Метод не поддерживается.', 405);
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Ошибка сервера: ' . $e->getMessage()], JSON_UNESCAPED_UNICODE);
}

/* ----------------------------- GET ----------------------------- */
function handle_get()
{
    $rows = db()->query("SELECT * FROM places ORDER BY is_user ASC, created_at ASC, id ASC")->fetchAll();
    $out = array_map('row_to_place', $rows);
    echo json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
}

/* ----------------------------- POST ---------------------------- */
function handle_post()
{
    // Добавлять/редактировать места могут только зарегистрированные пользователи.
    $user = require_login();

    // Если запрос больше post_max_size, PHP обнуляет $_POST и $_FILES.
    // Ловим это, чтобы дать понятную ошибку вместо «укажите название».
    if (empty($_POST) && empty($_FILES) && ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
        fail('Файлы слишком большие — превышен общий лимит загрузки сервера (post_max_size). Уменьшите фото или загрузите меньше.', 413);
    }

    // Если передан id — это редактирование существующего места.
    $editId = trim($_POST['id'] ?? ($_GET['id'] ?? ''));
    if ($editId !== '') {
        handle_update($user, $editId);
        return;
    }

    $name   = clean_text($_POST['name']   ?? '');
    $region = trim($_POST['region'] ?? '');
    $zone   = trim($_POST['zone'] ?? '');
    $latRaw = $_POST['lat'] ?? '';
    $lngRaw = $_POST['lng'] ?? '';

    if ($name === '') {
        fail('Укажите название места.');
    }
    if (!in_array($region, $GLOBALS['ALLOWED_REGIONS'], true)) {
        fail('Неизвестный регион.');
    }
    // Зона необязательна; если указана неизвестная — просто не сохраняем её.
    $allowedZones = $GLOBALS['ALLOWED_ZONES'][$region] ?? [];
    if ($zone !== '' && !in_array($zone, $allowedZones, true)) {
        $zone = '';
    }
    if ($latRaw === '' || $lngRaw === '' || !is_numeric($latRaw) || !is_numeric($lngRaw)) {
        fail('Поставьте метку на карте или введите координаты.');
    }
    $lat = (float) $latRaw;
    $lng = (float) $lngRaw;
    if ($lat < -90 || $lat > 90 || $lng < -180 || $lng > 180) {
        fail('Координаты вне допустимого диапазона.');
    }

    // Картинки: загруженные файлы + ссылки из текстового поля.
    $images = array_merge(save_uploaded_images(), parse_url_images($_POST['img'] ?? ''));

    $descr = clean_text($_POST['long'] ?? '');
    if ($descr === '') {
        $descr = clean_text($_POST['short'] ?? '');
    }
    if ($descr === '') {
        $descr = 'Описание пока не добавлено.';
    }

    $id = 'u-' . time() . '-' . bin2hex(random_bytes(3));

    $stmt = db()->prepare(
        "INSERT INTO places
            (id, region, zone, cat, name, short, descr, addr, tip, lat, lng, images, tags, tags2, is_user, user_id, author)
         VALUES
            (:id, :region, :zone, :cat, :name, :short, :descr, :addr, :tip, :lat, :lng, :images, NULL, NULL, 1, :user_id, :author)"
    );
    $stmt->execute([
        ':id'     => $id,
        ':region' => $region,
        ':zone'   => $zone,
        ':cat'    => clean_text($_POST['cat'] ?? 'Природа'),
        ':name'   => $name,
        ':short'  => clean_text($_POST['short'] ?? ''),
        ':descr'  => $descr,
        ':addr'   => clean_text($_POST['addr'] ?? ''),
        ':tip'    => '',
        ':lat'    => $lat,
        ':lng'    => $lng,
        ':images' => json_encode($images, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        ':user_id' => $user['id'],
        ':author'  => $user['username'],
    ]);

    $row = db()->prepare("SELECT * FROM places WHERE id = ?");
    $row->execute([$id]);
    $place = $row->fetch();

    http_response_code(201);
    echo json_encode(row_to_place($place), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
}

/* ---------------------------- UPDATE --------------------------- */
function handle_update(array $user, string $id)
{
    $pdo = db();
    $row = $pdo->prepare("SELECT * FROM places WHERE id = ?");
    $row->execute([$id]);
    $place = $row->fetch();
    if (!$place) {
        fail('Место не найдено.', 404);
    }

    // Редактировать может: администратор — любое место; обычный пользователь —
    // только своё добавленное место.
    $isOwner = ((int) ($place['user_id'] ?? 0) === (int) $user['id']) && (int) $place['is_user'] === 1;
    if (empty($user['isAdmin']) && !$isOwner) {
        fail('Это место может редактировать только автор или администратор.', 403);
    }

    $name   = clean_text($_POST['name'] ?? '');
    $region = trim($_POST['region'] ?? '');
    $zone   = trim($_POST['zone'] ?? '');
    $latRaw = $_POST['lat'] ?? '';
    $lngRaw = $_POST['lng'] ?? '';

    if ($name === '') {
        fail('Укажите название места.');
    }
    if (!in_array($region, $GLOBALS['ALLOWED_REGIONS'], true)) {
        fail('Неизвестный регион.');
    }
    $allowedZones = $GLOBALS['ALLOWED_ZONES'][$region] ?? [];
    if ($zone !== '' && !in_array($zone, $allowedZones, true)) {
        $zone = '';
    }
    if ($latRaw === '' || $lngRaw === '' || !is_numeric($latRaw) || !is_numeric($lngRaw)) {
        fail('Поставьте метку на карте или введите координаты.');
    }
    $lat = (float) $latRaw;
    $lng = (float) $lngRaw;
    if ($lat < -90 || $lat > 90 || $lng < -180 || $lng > 180) {
        fail('Координаты вне допустимого диапазона.');
    }

    // Картинки: оставленные старые (keepImages) + новые файлы + новые ссылки.
    $existing = $place['images'] ? json_decode($place['images'], true) : [];
    if (!is_array($existing)) $existing = [];
    $keep = json_decode($_POST['keepImages'] ?? '[]', true);
    if (!is_array($keep)) $keep = [];
    $kept = array_values(array_filter($existing, function ($u) use ($keep) {
        return in_array($u, $keep, true);
    }));
    $added  = array_merge(save_uploaded_images(), parse_url_images($_POST['img'] ?? ''));
    $images = array_values(array_unique(array_merge($kept, $added)));

    // Удаляем с диска убранные загруженные файлы.
    foreach ($existing as $u) {
        if (is_string($u) && strpos($u, UPLOAD_URL . '/') === 0 && !in_array($u, $kept, true)) {
            $file = __DIR__ . '/../' . $u;
            if (is_file($file)) { @unlink($file); }
        }
    }

    $descr = clean_text($_POST['long'] ?? '');
    if ($descr === '') { $descr = clean_text($_POST['short'] ?? ''); }
    if ($descr === '') { $descr = 'Описание пока не добавлено.'; }

    $stmt = $pdo->prepare(
        "UPDATE places SET
            region = :region, zone = :zone, cat = :cat, name = :name,
            short = :short, descr = :descr, addr = :addr,
            lat = :lat, lng = :lng, images = :images
         WHERE id = :id"
    );
    $stmt->execute([
        ':region' => $region,
        ':zone'   => $zone,
        ':cat'    => clean_text($_POST['cat'] ?? ($place['cat'] ?: 'Природа')),
        ':name'   => $name,
        ':short'  => clean_text($_POST['short'] ?? ''),
        ':descr'  => $descr,
        ':addr'   => clean_text($_POST['addr'] ?? ''),
        ':lat'    => $lat,
        ':lng'    => $lng,
        ':images' => json_encode($images, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        ':id'     => $id,
    ]);

    $out = $pdo->prepare("SELECT * FROM places WHERE id = ?");
    $out->execute([$id]);
    echo json_encode(row_to_place($out->fetch()), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
}

/* ---------------------------- DELETE --------------------------- */
function handle_delete()
{
    $user = require_login();

    $id = $_GET['id'] ?? '';
    if ($id === '') {
        fail('Не указан id места.');
    }

    $pdo = db();
    $row = $pdo->prepare("SELECT * FROM places WHERE id = ?");
    $row->execute([$id]);
    $place = $row->fetch();

    if (!$place) {
        fail('Место не найдено.', 404);
    }

    // Кто может удалить: администратор — любое место; обычный пользователь —
    // только своё добавленное место.
    $isOwner = ((int) ($place['user_id'] ?? 0) === (int) $user['id']) && (int) $place['is_user'] === 1;
    if (empty($user['isAdmin']) && !$isOwner) {
        fail('Это место можно удалить только автору или администратору.', 403);
    }

    // Удаляем загруженные файлы этого места.
    $imgs = $place['images'] ? json_decode($place['images'], true) : [];
    if (is_array($imgs)) {
        foreach ($imgs as $u) {
            if (is_string($u) && strpos($u, UPLOAD_URL . '/') === 0) {
                $file = __DIR__ . '/../' . $u;
                if (is_file($file)) {
                    @unlink($file);
                }
            }
        }
    }

    $pdo->prepare("DELETE FROM places WHERE id = ?")->execute([$id]);
    echo json_encode(['ok' => true]);
}

/* --------------------------- Хелперы --------------------------- */

// Превращает строку из БД в объект для фронтенда.
function row_to_place(array $r): array
{
    $imgs = $r['images'] ? json_decode($r['images'], true) : [];
    return [
        'id'     => $r['id'],
        'region' => $r['region'],
        'zone'   => $r['zone'] ?? '',
        'cat'    => $r['cat'],
        'name'   => $r['name'],
        'short'  => $r['short'],
        'long'   => $r['descr'],
        'addr'   => $r['addr'],
        'tip'    => $r['tip'],
        'lat'    => (float) $r['lat'],
        'lng'    => (float) $r['lng'],
        'img'    => is_array($imgs) ? $imgs : [],
        'tags'   => $r['tags'],
        'tags2'  => $r['tags2'],
        'isUser' => ((int) $r['is_user']) === 1,
        'author' => $r['author'] ?? '',
        'userId' => isset($r['user_id']) ? (int) $r['user_id'] : 0,
    ];
}

// Сохраняет загруженные файлы, возвращает массив их относительных URL.
// При явных проблемах (нет прав на запись, файл больше лимита, не картинка)
// завершает запрос понятной ошибкой, а не молча теряет фото.
function save_uploaded_images(): array
{
    $urls = [];
    if (empty($_FILES['photos']) || !isset($_FILES['photos']['name'])) {
        return $urls;
    }

    // Есть ли вообще выбранные файлы (не пустой input)?
    $names = (array) $_FILES['photos']['name'];
    $hasAny = false;
    foreach ($names as $nm) {
        if ($nm !== '' && $nm !== null) { $hasAny = true; break; }
    }
    if (!$hasAny) {
        return $urls;
    }

    if (!is_dir(UPLOAD_DIR)) {
        @mkdir(UPLOAD_DIR, 0775, true);
    }
    if (!is_dir(UPLOAD_DIR) || !is_writable(UPLOAD_DIR)) {
        fail('Сервер не может сохранить фото: папка uploads/ недоступна на запись. Поставьте ей права 755 или 775.', 500);
    }

    $files   = $_FILES['photos'];
    $allowed = $GLOBALS['ALLOWED_IMAGE_TYPES'];
    $finfo   = function_exists('finfo_open') ? finfo_open(FILEINFO_MIME_TYPE) : null;

    for ($i = 0, $n = count($names); $i < $n; $i++) {
        $err = $files['error'][$i] ?? UPLOAD_ERR_NO_FILE;
        if ($err === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        if ($err === UPLOAD_ERR_INI_SIZE || $err === UPLOAD_ERR_FORM_SIZE) {
            fail('Один из файлов больше лимита сервера (upload_max_filesize). Уменьшите фото и попробуйте снова.', 413);
        }
        if ($err !== UPLOAD_ERR_OK) {
            fail('Не удалось принять файл (код ошибки ' . $err . '). Попробуйте другое фото.', 400);
        }

        $tmp = $files['tmp_name'][$i];
        if (!is_uploaded_file($tmp)) {
            continue;
        }
        if (($files['size'][$i] ?? 0) > MAX_UPLOAD_BYTES) {
            fail('Файл «' . basename((string) $names[$i]) . '» больше ' . round(MAX_UPLOAD_BYTES / 1048576) . ' МБ.', 413);
        }
        $mime = $finfo ? finfo_file($finfo, $tmp) : ($files['type'][$i] ?? '');
        if (!isset($allowed[$mime])) {
            fail('Файл «' . basename((string) $names[$i]) . '» не похож на картинку (JPG, PNG, WEBP или GIF).', 415);
        }

        $ext  = $allowed[$mime];
        $fname = 'p' . date('Ymd_His') . '_' . bin2hex(random_bytes(5)) . '.' . $ext;
        $dest  = UPLOAD_DIR . '/' . $fname;
        if (move_uploaded_file($tmp, $dest)) {
            @chmod($dest, 0644);
            $urls[] = UPLOAD_URL . '/' . $fname;
        } else {
            fail('Не удалось сохранить файл на сервере. Проверьте права на папку uploads/.', 500);
        }
    }

    if ($finfo) {
        finfo_close($finfo);
    }
    return $urls;
}

// Достаёт корректные http(s)-ссылки из строки (разделители — запятая/пробел).
function parse_url_images($str): array
{
    $out = [];
    foreach (preg_split('/[\s,]+/', (string) $str) as $u) {
        $u = trim($u);
        if ($u !== '' && preg_match('#^https?://#i', $u)) {
            $out[] = $u;
        }
    }
    return $out;
}

// Обрезает пробелы и приводит строку к корректному UTF-8
// (отбрасывает битые байты, чтобы одна запись не ломала весь JSON-ответ).
function clean_text($s): string
{
    $s = trim((string) $s);
    if ($s === '') {
        return '';
    }
    if (function_exists('mb_convert_encoding')) {
        $s = mb_convert_encoding($s, 'UTF-8', 'UTF-8');
    }
    return $s;
}

// Отдаёт ошибку и завершает запрос.
function fail(string $msg, int $code = 400): void
{
    http_response_code($code);
    echo json_encode(['error' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}
