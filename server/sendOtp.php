<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require 'PHPMailer-7.1.1/src/Exception.php';
require 'PHPMailer-7.1.1/src/PHPMailer.php';
require 'PHPMailer-7.1.1/src/SMTP.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$email = $data["email"] ?? "";
if(empty($email)){
    echo json_encode([
        "success" => false,
        "message" => "Email not received",
        "rawData" => $data
    ]);
    exit;
}
file_put_contents(
    "debug.txt",
    file_get_contents("php://input")
);
$otp = rand(100000, 999999);

$mail = new PHPMailer(true);

try {

    $mail->isSMTP();

    $mail->Host = "smtp.gmail.com";

    $mail->SMTPAuth = true;

    $mail->Username =
    "kodaprasanthilakshmi03@gmail.com";

    $mail->Password =
    "sxtc pcmq ahpo tqni";

    $mail->SMTPSecure =
    PHPMailer::ENCRYPTION_STARTTLS;

    $mail->Port = 587;

    $mail->setFrom(
        "kodaprasanthilakshmi03@gmail.com",
        "TicketShow"
    );

    $mail->addAddress($email);

    $mail->isHTML(true);

    $mail->Subject =
    "TicketShow OTP Verification";

    $mail->Body =
    "<h2>Your OTP is: $otp</h2>";

    $mail->send();

    echo json_encode([
        "success" => true,
        "otp" => (string)$otp
    ]);

} catch (Exception $e) {

    echo json_encode([
        "success" => false,
        "message" => $mail->ErrorInfo
    ]);

}