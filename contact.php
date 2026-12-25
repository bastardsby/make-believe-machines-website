<?php
// Contact form handler for Hostinger (or any PHP host).
// The form on the About page posts here and expects JSON back.
header('Content-Type: application/json');

$to   = 'justin@makebelievemachines.com';
// Must be an address on your own domain, or many mail servers will reject it.
$from = 'website@makebelievemachines.com';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }
// Honeypot: real visitors never see or fill this field.
if (!empty($_POST['website'])) { echo '{"ok":true}'; exit; }

$clean = fn($v, $n) => trim(substr(str_replace(["\r", "\n"], ' ', (string)($v ?? '')), 0, $n));
$name  = $clean($_POST['name'] ?? '', 120);
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$kind  = $clean($_POST['kind'] ?? '', 60);
$msg   = trim(substr((string)($_POST['message'] ?? ''), 0, 8000));

if ($name === '' || !$email || $msg === '') { http_response_code(400); echo '{"ok":false}'; exit; }

$subject = "Project inquiry: $kind, from $name";
$body    = "Name: $name\nEmail: $email\nKind of project: $kind\n\n$msg\n";
$headers = "From: Make-Believe Machines <$from>\r\nReply-To: $name <$email>\r\nContent-Type: text/plain; charset=UTF-8";

$ok = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, "-f$from");
http_response_code($ok ? 200 : 500);
echo json_encode(['ok' => $ok]);
