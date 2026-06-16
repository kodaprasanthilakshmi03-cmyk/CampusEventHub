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

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);

    exit();
}

$college = $_GET['college'] ?? '';

$response = [];

/* TOTAL EVENTS */

$stmt = $conn->prepare(
"
SELECT COUNT(*) AS total
FROM events
WHERE college = ?
"
);

$stmt->bind_param(
    "s",
    $college
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$response['totalEvents'] =
$row['total'] ?? 0;

/* RECENT EVENTS */

$stmt = $conn->prepare(
"
SELECT
ID,
title,
category,
organizer_name,
date,
time,
venue,
total_seats,
image,
college
FROM events
WHERE college = ?
ORDER BY ID DESC
LIMIT 5
"
);

$stmt->bind_param(
    "s",
    $college
);

$stmt->execute();

$result = $stmt->get_result();

$events = [];

while (
    $row = $result->fetch_assoc()
) {

    $events[] = $row;
}

$response['events'] = $events;

/* TOTAL BOOKINGS */

$stmt = $conn->prepare(
"
SELECT COUNT(*) AS total
FROM bookings b

JOIN events e
ON b.eventId = e.ID

WHERE e.college = ?
"
);

$stmt->bind_param(
    "s",
    $college
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$response['totalBookings'] =
$row['total'] ?? 0;

/* TOTAL USERS */

$stmt = $conn->prepare(
"
SELECT COUNT(*) AS total
FROM users
WHERE college = ?
"
);

$stmt->bind_param(
    "s",
    $college
);

$stmt->execute();

$result = $stmt->get_result();

$row = $result->fetch_assoc();

$response['totalUsers'] =
$row['total'] ?? 0;

echo json_encode(
    $response
);

$conn->close();

?>