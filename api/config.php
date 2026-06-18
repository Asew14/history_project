<?php
/* ===================================================================
   Общие настройки бэкенда.
   Меняй пути/лимиты только здесь — остальной код берёт значения отсюда.
   =================================================================== */

// Папка, где лежит файл базы данных (должна быть доступна на запись).
define('DATA_DIR', __DIR__ . '/../data');
define('DB_FILE', DATA_DIR . '/places.sqlite');

// Папка для загруженных пользователями фотографий.
define('UPLOAD_DIR', __DIR__ . '/../uploads');
// Относительный URL этой папки от корня сайта (как фронтенд видит картинки).
define('UPLOAD_URL', 'uploads');

// Максимальный размер одного загружаемого файла — 6 МБ.
// Внимание: на хостинге ещё действуют upload_max_filesize и post_max_size в php.ini.
define('MAX_UPLOAD_BYTES', 6 * 1024 * 1024);

// Разрешённые типы изображений: mime => расширение.
$GLOBALS['ALLOWED_IMAGE_TYPES'] = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif',
];

// Зоны внутри регионов: регион => [id зон]. Заданы только у регионов,
// у которых есть деление на зоны (исходные 7). Должно совпадать с REGIONS в app.js.
$GLOBALS['ALLOWED_ZONES'] = [
    'krasnodar' => ['chernomore', 'predgorye', 'ravnina', 'priazovye'],
    'chelyabinsk' => ['gornozavod', 'ozyora', 'step', 'gorod'],
    'tatarstan' => ['kazan', 'ostrova', 'zakamye'],
    'stavropol' => ['yugozapad', 'tsentr', 'yug', 'vostok'],
    'rostov' => ['rostov_gorod', 'priazovye', 'sever', 'vostok'],
    'sverdlovsk' => ['ekb', 'sever', 'zapad'],
    'nizhny' => ['nn_gorod', 'sever', 'yug'],
];

$GLOBALS['ALLOWED_REGIONS'] = [
    'belgorod', 'bryansk', 'vladimir', 'voronezh', 'ivanovo', 'kaluga', 'kostroma', 'kursk', 'lipetsk', 'moscow_obl', 'oryol', 'ryazan', 'smolensk', 'tambov', 'tver', 'tula', 'yaroslavl', 'moscow', 'kareliya', 'komi', 'arkhangelsk', 'vologda', 'kaliningrad', 'leningrad_obl', 'murmansk', 'novgorod', 'pskov', 'nenets', 'spb', 'adygeya', 'kalmykiya', 'krasnodar', 'astrakhan', 'volgograd', 'rostov', 'dagestan', 'ingushetiya', 'kbr', 'kchr', 'osetiya', 'chechnya', 'stavropol', 'bashkortostan', 'mariyel', 'mordoviya', 'tatarstan', 'udmurtiya', 'chuvashiya', 'perm', 'kirov', 'nizhny', 'orenburg', 'penza', 'samara', 'saratov', 'ulyanovsk', 'kurgan', 'sverdlovsk', 'tyumen', 'chelyabinsk', 'hmao', 'yanao', 'altay_resp', 'tyva', 'khakasiya', 'altay_kray', 'krasnoyarsk', 'irkutsk', 'kemerovo', 'novosibirsk', 'omsk', 'tomsk', 'buryatiya', 'yakutiya', 'zabaykalye', 'kamchatka', 'primorye', 'khabarovsk', 'amur', 'magadan', 'sakhalin', 'eao', 'chukotka'
];

$GLOBALS['MACRO_REGIONS'] = [
    'cfo' => ['name' => 'Центральный', 'regions' => ['belgorod', 'bryansk', 'vladimir', 'voronezh', 'ivanovo', 'kaluga', 'kostroma', 'kursk', 'lipetsk', 'moscow_obl', 'oryol', 'ryazan', 'smolensk', 'tambov', 'tver', 'tula', 'yaroslavl', 'moscow']],
    'szfo' => ['name' => 'Северо-Западный', 'regions' => ['kareliya', 'komi', 'arkhangelsk', 'vologda', 'kaliningrad', 'leningrad_obl', 'murmansk', 'novgorod', 'pskov', 'nenets', 'spb']],
    'yufo' => ['name' => 'Южный', 'regions' => ['adygeya', 'kalmykiya', 'krasnodar', 'astrakhan', 'volgograd', 'rostov']],
    'skfo' => ['name' => 'Северо-Кавказский', 'regions' => ['dagestan', 'ingushetiya', 'kbr', 'kchr', 'osetiya', 'chechnya', 'stavropol']],
    'pfo' => ['name' => 'Приволжский', 'regions' => ['bashkortostan', 'mariyel', 'mordoviya', 'tatarstan', 'udmurtiya', 'chuvashiya', 'perm', 'kirov', 'nizhny', 'orenburg', 'penza', 'samara', 'saratov', 'ulyanovsk']],
    'urfo' => ['name' => 'Уральский', 'regions' => ['kurgan', 'sverdlovsk', 'tyumen', 'chelyabinsk', 'hmao', 'yanao']],
    'sfo' => ['name' => 'Сибирский', 'regions' => ['altay_resp', 'tyva', 'khakasiya', 'altay_kray', 'krasnoyarsk', 'irkutsk', 'kemerovo', 'novosibirsk', 'omsk', 'tomsk']],
    'dfo' => ['name' => 'Дальневосточный', 'regions' => ['buryatiya', 'yakutiya', 'zabaykalye', 'kamchatka', 'primorye', 'khabarovsk', 'amur', 'magadan', 'sakhalin', 'eao', 'chukotka']],
];

// Логин/пароль первого администратора, создаётся при первом запуске.
define('ROOT_LOGIN', 'root');
define('ROOT_PASSWORD', 'root');
