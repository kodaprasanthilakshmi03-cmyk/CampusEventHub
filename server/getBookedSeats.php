<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$eventId =
intval($_GET["eventId"]);

$result =
$conn->query(
"SELECT seat_number
FROM booked_seats
WHERE event_id = $eventId"
);

$seats = [];

while(
$row =
$result->fetch_assoc()
){

$seats[] =
intval(
$row["seat_number"]
);

}

echo json_encode($seats);