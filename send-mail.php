<?php
header('Content-Type: text/plain; charset=UTF-8');

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
  echo "invalid";
  exit;
}

$name   = isset($_POST["name"]) ? trim($_POST["name"]) : "";
$phone  = isset($_POST["phone"]) ? trim($_POST["phone"]) : "";
$device = isset($_POST["device"]) ? trim($_POST["device"]) : "";
$issue  = isset($_POST["issue"]) ? trim($_POST["issue"]) : "";

if ($name === "" || $phone === "" || $device === "" || $issue === "") {
  echo "invalid";
  exit;
}

$name   = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$phone  = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$device = htmlspecialchars($device, ENT_QUOTES, 'UTF-8');
$issue  = nl2br(htmlspecialchars($issue, ENT_QUOTES, 'UTF-8'));

$to = "poshtibanibartar9@gmail.com";
$subject = "درخواست تعمیر جدید از سایت برتر سرویس";

$message = "
<html>
  <body style='font-family:tahoma; direction:rtl;'>
    <h2>درخواست جدید ثبت شد</h2>
    <p><strong>نام:</strong> {$name}</p>
    <p><strong>تلفن:</strong> {$phone}</p>
    <p><strong>دستگاه:</strong> {$device}</p>
    <p><strong>شرح مشکل:</strong><br>{$issue}</p>
  </body>
</html>
";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type:text/html;charset=UTF-8\r\n";

/*
  خیلی مهم:
  بهتر است From دامنه خودت باشد.
  اگر دامنه داری، همین را درست کن:
*/
$headers .= "From: noreply@bartar-repairer.com\r\n";

$sent = mail($to, $subject, $message, $headers);

echo $sent ? "success" : "error";
exit;