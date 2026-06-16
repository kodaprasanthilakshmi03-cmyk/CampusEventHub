<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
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

$email =
$data["email"] ?? "";

$name =
$data["name"] ?? "";

$eventName =
$data["eventName"] ?? "";

$organizerName =
$data["organizerName"] ?? "";

$venue =
$data["venue"] ?? "";

$location =
$data["location"] ?? "";

$eventMode =
$data["eventMode"] ?? "";

$eventDate =
$data["eventDate"] ?? "";

$eventTime =
$data["eventTime"] ?? "";

$description =
$data["description"] ?? "";

$imageFileName =
$data["imageFileName"] ?? "";

$seats =
$data["seats"] ?? [];

$seatNumbers =
implode(", ", $seats);

$tickets =
$data["tickets"] ?? 0;

$amount =
$data["amount"] ?? 0;

$meetingLink =
$data["meetingLink"] ?? "";

$certificateAvailable =
$data["certificateAvailable"] ?? "No";

$prizePool =
$data["prizePool"] ?? "";

if(empty($email)){

    echo json_encode([
        "success" => false,
        "message" => "Email not received"
    ]);

    exit;
}

$mail = new PHPMailer(true);

try{

    $mail->isSMTP();

    $mail->Host =
    "smtp.gmail.com";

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
        "CampusEventHub"
    );

    $mail->addAddress($email);
    if(
    !empty($imageFileName) &&
    file_exists(
        __DIR__ . "/uploads/" . $imageFileName
    )
){

    $mail->addEmbeddedImage(
        __DIR__ . "/uploads/" . $imageFileName,
        "eventimg"
    );

}

    $mail->isHTML(true);

    $mail->Subject =
    "Booking Confirmation - ".$eventName;

    $mail->Body = "

    <div style='
    max-width:700px;
    margin:auto;
    background:#f8f9fa;
    padding:20px;
    border-radius:15px;
    font-family:Arial,sans-serif;
    '>

    <h1 style='
    text-align:center;
    color:#6a2ca0;
    '>
    CampusEventHub
    </h1>

    <h2 style='
    text-align:center;
    color:#28a745;
    '>
    🎉 Booking Confirmed
    </h2>

    <p>
    Hello <b>$name</b>,
    </p>

    <p>
    Your booking has been successfully confirmed.
    </p>

    <img
src='cid:eventimg'
style='
width:100%;
max-height:300px;
object-fit:cover;
border-radius:10px;
'>

    <br><br>

    <table
    style='
    width:100%;
    border-collapse:collapse;
    '>

    <tr>
    <td><b>Event Name</b></td>
    <td>$eventName</td>
    </tr>

    <tr>
    <td><b>Organizer</b></td>
    <td>$organizerName</td>
    </tr>

    <tr>
    <td><b>Venue</b></td>
    <td>$venue</td>
    </tr>

    <tr>
    <td><b>Location</b></td>
    <td>$location</td>
    </tr>

    <tr>
    <td><b>Mode</b></td>
    <td>$eventMode</td>
    </tr>
    " .

(
($eventMode === "Online" ||
$eventMode === "Hybrid")
&& !empty($meetingLink)

?

"

<tr>
<td>
<b style='color:#dc3545'>
Meeting Link
</b>
</td>

<td>
<a href='$meetingLink'>
Join Meeting
</a>
</td>
</tr>

"

:

""

)

. "

    <tr>
    <td><b>Date</b></td>
    <td>$eventDate</td>
    </tr>

    <tr>
    <td><b>Time</b></td>
    <td>$eventTime</td>
    </tr>

    <tr>
    <td><b>Seat Numbers</b></td>
    <td>$seatNumbers</td>
    </tr>

    <tr>
    <td><b>Tickets</b></td>
    <td>$tickets</td>
    </tr>

    " .

(
$amount > 0

?

"

<tr>
<td><b>Total Amount</b></td>
<td>₹$amount</td>
</tr>

"

:

"

<tr>

<td>

<b style='color:#198754'>
Registration Fee
</b>

</td>

<td>

<b style='
color:#198754;
font-size:16px;
'>

FREE

</b>

</td>

</tr>

"

)

. "
    <tr>
<td>
<b style='color:#198754'>
Certificate
</b>
</td>

<td>

<b style='
color:#198754;
font-size:16px;
'>

$certificateAvailable

</b>

</td>

</tr>
" .

(
!empty($prizePool)

?

"

<tr>

<td>

<b style='
color:#ffc107;
font-size:16px;
'>

Prize Pool

</b>

</td>

<td>

<b style='
color:#ffc107;
font-size:16px;
'>

$prizePool

</b>

</td>

</tr>

"

:

""

)

. "

    </table>

    <br>

    <div style='
    background:white;
    padding:15px;
    border-left:5px solid #6a2ca0;
    border-radius:8px;
    '>

    <h3>
    Event Description
    </h3>

    <p>
    $description
    </p>

    </div>

    <br>

    <div style='
    background:#6a2ca0;
    color:white;
    padding:15px;
    border-radius:10px;
    text-align:center;
    '>

    Please keep this email as your booking confirmation.

    </div>

    <br>

    <p>
    Thank you for choosing
    <b>CampusEventHub</b>.
    </p>

    <p>
    We wish you a wonderful event experience.
    </p>

    </div>
    ";

    $mail->send();

    echo json_encode([
        "success" => true,
        "message" => "Mail Sent Successfully"
    ]);

}
catch(Exception $e){

    echo json_encode([
        "success" => false,
        "message" => $mail->ErrorInfo
    ]);
}