<?php
// Olea Studio — obsługa formularza kwalifikującego (hosting home.pl, PHP 8.x).
// Bez JS: POST + przekierowanie. Z JS (Accept: application/json): odpowiedź JSON.
declare(strict_types=1);

$configFile = __DIR__ . '/kontakt-config.php';
if (!is_file($configFile)) {
    http_response_code(500);
    exit('Brak pliku kontakt-config.php');
}
$cfg = require $configFile;

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');

function respond(bool $ok, string $error = '', int $status = 200): never
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($ok ? 200 : $status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $error], JSON_UNESCAPED_UNICODE);
    } else {
        header('Location: ' . ($ok ? '/dziekujemy' : '/kontakt?blad=' . rawurlencode($error)), true, 303);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(false, 'metoda', 405);
}

// Pole-pułapka i zbyt szybkie wysłanie: udajemy sukces, nic nie wysyłamy
if (trim((string)($_POST['www'] ?? '')) !== '') respond(true);
$t = (int)($_POST['t'] ?? 0);
if ($t > 0 && (time() - $t) < (int)$cfg['min_seconds']) respond(true);

// Limit zgłoszeń z jednego IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/olea_rl_' . hash('sha256', $ip . $cfg['salt']);
$now = time();
$hits = is_file($rlFile) ? array_filter(array_map('intval', explode(',', (string)file_get_contents($rlFile))), fn($h) => $h > $now - 3600) : [];
if (count($hits) >= (int)$cfg['max_per_hour']) respond(false, 'limit', 429);

// Dane wejściowe
function field(string $name, int $max): string
{
    $v = trim((string)($_POST[$name] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
    return mb_substr($v, 0, $max);
}
function oneLine(string $v): string
{
    return trim(str_replace(["\r", "\n"], ' ', $v));
}

$allowed = [
    'typ' => ['Klinika medycyny estetycznej', 'Prywatna placówka medyczna', 'Salon beauty, SPA lub wellness', 'Inny typ placówki'],
    'metraz' => ['do 100 m²', '100–200 m²', '200–400 m²', 'powyżej 400 m²'],
    'etap' => ['', 'Szukam lokalu', 'Mam lokal', 'Mam projekt, szukam wykonawcy', 'Rozbudowa lub kolejna lokalizacja'],
    'zakres' => ['', 'Projekt', 'Projekt i nadzór', 'Pod klucz', 'Jeszcze nie wiem'],
    'termin' => ['', 'w ciągu 6 miesięcy', '6–12 miesięcy', 'powyżej roku'],
    'budzet' => ['', 'do 500 tys. zł', '500 tys. – 1 mln zł', '1–3 mln zł', 'powyżej 3 mln zł'],
];

$d = [];
foreach ($allowed as $k => $list) {
    $d[$k] = field($k, 80);
    if (!in_array($d[$k], $list, true)) respond(false, $k, 422);
}
$d['gabinety'] = (string)max(0, min(99, (int)($_POST['gabinety'] ?? 0)));
$d['imie'] = oneLine(field('imie', 120));
$d['miasto'] = oneLine(field('miasto', 80));
$d['email'] = oneLine(field('email', 160));
$d['telefon'] = oneLine(field('telefon', 30));
$d['wiadomosc'] = field('wiadomosc', 3000);

if (mb_strlen($d['imie']) < 2) respond(false, 'imie', 422);
if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) respond(false, 'email', 422);
if (($_POST['zgoda'] ?? '') !== 'tak') respond(false, 'zgoda', 422);

// Treść powiadomienia
$rows = [
    'Typ placówki' => $d['typ'],
    'Metraż' => $d['metraz'],
    'Liczba gabinetów' => $d['gabinety'] === '0' ? '' : $d['gabinety'],
    'Etap' => $d['etap'],
    'Zakres współpracy' => $d['zakres'],
    'Planowane otwarcie' => $d['termin'],
    'Budżet' => $d['budzet'],
    'Imię i nazwisko' => $d['imie'],
    'Miasto' => $d['miasto'],
    'E-mail' => $d['email'],
    'Telefon' => $d['telefon'],
];
$body = "Nowe zgłoszenie z formularza na oleastudio.pl\n\n";
foreach ($rows as $label => $value) {
    if ($value !== '') $body .= str_pad($label . ':', 22) . $value . "\n";
}
if ($d['wiadomosc'] !== '') $body .= "\nO projekcie:\n" . $d['wiadomosc'] . "\n";
$body .= "\nZgoda na przetwarzanie danych: tak\nWysłano: " . date('Y-m-d H:i') . "\n";

function send(string $to, string $subject, string $body, string $from, string $fromName, string $replyTo = ''): bool
{
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'From: ' . mb_encode_mimeheader($fromName, 'UTF-8') . ' <' . $from . '>',
    ];
    if ($replyTo !== '') $headers[] = 'Reply-To: ' . $replyTo;
    return mail($to, mb_encode_mimeheader($subject, 'UTF-8'), $body, implode("\r\n", $headers), '-f' . $from);
}

$subject = 'Zgłoszenie: ' . $d['typ'] . ', ' . $d['metraz'];
$sent = send($cfg['to'], $subject, $body, $cfg['from'], $cfg['from_name'], $d['email']);
if (!$sent) respond(false, 'wysylka', 500);

// Zapis próby do limitu dopiero po udanej wysyłce
$hits[] = $now;
@file_put_contents($rlFile, implode(',', $hits), LOCK_EX);

// Potwierdzenie dla klienta
$confirm = "Dzień dobry,\n\n"
    . "dziękujemy za zgłoszenie. Przeczytamy je i odezwiemy się, żeby umówić konsultację.\n"
    . "Jeśli masz rzut lokalu, zdjęcia albo moodboard, przygotuj je na rozmowę.\n\n"
    . "Podsumowanie zgłoszenia:\n";
foreach (['Typ placówki', 'Metraż', 'Etap', 'Zakres współpracy', 'Planowane otwarcie'] as $label) {
    if ($rows[$label] !== '') $confirm .= '– ' . $label . ': ' . $rows[$label] . "\n";
}
$confirm .= "\nOlea Studio\nDesigned by Artists, Verified by Practitioners.\n" . $cfg['site'] . "\n";
send($d['email'], 'Olea Studio: otrzymaliśmy Twoje zgłoszenie', $confirm, $cfg['from'], $cfg['from_name'], $cfg['to']);

respond(true);
