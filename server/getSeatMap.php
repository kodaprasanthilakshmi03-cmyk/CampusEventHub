<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]));
}

$eventId = (int)($_GET["eventId"] ?? 0);

$eventQuery = $conn->query(
    "SELECT total_seats
     FROM events
     WHERE ID = $eventId"
);

$event = $eventQuery->fetch_assoc();

$totalSeats = (int)$event["total_seats"];

$result = $conn->query(
    "SELECT seat_number
     FROM booked_seats
     WHERE event_id = $eventId"
);

$bookedSeats = [];

while ($row = $result->fetch_assoc()) {

    $bookedSeats[] =
    (int)$row["seat_number"];

}

echo json_encode([
    "totalSeats" => $totalSeats,
    "bookedSeats" => $bookedSeats
]);

$conn->close();

?>