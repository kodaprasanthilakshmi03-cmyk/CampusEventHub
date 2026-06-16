<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit();
}

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$eventId =
$data["eventId"];

$seats =
$data["selectedSeats"];
$bookingId=$data["bookingId"]
foreach($seats as $seat){

    $stmt =
    $conn->prepare(
    "INSERT INTO booked_seats
    (event_id,seat_number,booking_id)
    VALUES(?,?)"
    );

    $stmt->bind_param(
        "ii",
        $eventId,
        $seat,
        $bookingId
    );

    $stmt->execute();
}

echo json_encode([
    "success" => true
]);