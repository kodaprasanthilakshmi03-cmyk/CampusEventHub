<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$college =
$_GET["college"] ?? "";

$eventStmt = $conn->prepare(
"
SELECT COUNT(*) AS total
FROM events
WHERE college = ?
"
);

$eventStmt->bind_param(
"s",
$college
);

$eventStmt->execute();

$events =
$eventStmt
->get_result()
->fetch_assoc()["total"];

/* Users */

$userStmt = $conn->prepare(
"
SELECT COUNT(*) AS total
FROM users
WHERE college = ?
"
);

$userStmt->bind_param(
"s",
$college
);

$userStmt->execute();

$users =
$userStmt
->get_result()
->fetch_assoc()["total"];

/* Bookings */

$bookingStmt = $conn->prepare(
"
SELECT COUNT(*) AS total
FROM bookings b

JOIN events e
ON b.eventId = e.ID

WHERE e.college = ?
"
);

$bookingStmt->bind_param(
"s",
$college
);

$bookingStmt->execute();

$bookings =
$bookingStmt
->get_result()
->fetch_assoc()["total"];

echo json_encode([

"events" =>
$events,

"users" =>
$users,

"bookings" =>
$bookings

]);

$conn->close();

?>