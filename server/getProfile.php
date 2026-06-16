<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$email = $_GET["email"] ?? "";

if(empty($email)){

    echo json_encode([
        "success" => false
    ]);

    exit;
}

$userStmt = $conn->prepare(
"
SELECT
id,
email,
role,
college
FROM users
WHERE email = ?
"
);

$userStmt->bind_param(
"s",
$email
);

$userStmt->execute();

$user =
$userStmt->get_result()->fetch_assoc();

$bookingStmt = $conn->prepare(
"
SELECT COUNT(*) AS totalBookings
FROM bookings
WHERE email = ?
"
);

$bookingStmt->bind_param(
"s",
$email
);

$bookingStmt->execute();

$totalBookings =
$bookingStmt
->get_result()
->fetch_assoc()["totalBookings"];

$upcomingStmt = $conn->prepare(
"
SELECT COUNT(*) AS upcomingEvents
FROM bookings b
JOIN events e
ON b.eventId = e.ID
WHERE b.email = ?
AND e.date >= CURDATE()
"
);

$upcomingStmt->bind_param(
"s",
$email
);

$upcomingStmt->execute();

$upcomingEvents =
$upcomingStmt
->get_result()
->fetch_assoc()["upcomingEvents"];

$completedEvents =
$totalBookings -
$upcomingEvents;

echo json_encode([

"user" => $user,

"totalBookings" =>
$totalBookings,

"upcomingEvents" =>
$upcomingEvents,

"completedEvents" =>
$completedEvents

]);

$conn->close();

?>