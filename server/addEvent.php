<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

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

$title = $_POST['title'] ?? '';
$category = $_POST['category'] ?? '';

$organizerName = $_POST['organizerName'] ?? '';
$organizerType = $_POST['organizerType'] ?? 'College';

$location = $_POST['location'] ?? '';

$eventMode = $_POST['eventMode'] ?? 'Offline';
$meetingLink = $_POST['meetingLink'] ?? '';

$registrationType = $_POST['registrationType'] ?? 'Free';

$participationType = $_POST['participationType'] ?? 'Individual';

$minTeamSize = (int)($_POST['minTeamSize'] ?? 1);
$maxTeamSize = (int)($_POST['maxTeamSize'] ?? 1);

$accessType = $_POST['accessType'] ?? 'Public';

$registrationDeadline =
$_POST['registrationDeadline'] ?? null;

$certificateAvailable =
$_POST['certificateAvailable'] ?? 'No';
$college =
$_POST["college"];

$featuredEvent =
$_POST['featuredEvent'] ?? 'No';

$date = $_POST['date'] ?? '';
$time = $_POST['time'] ?? '';

$venue = $_POST['venue'] ?? '';

$price = (float)($_POST['price'] ?? 0);
$image = '';

if(isset($_FILES['image']))
{
    $image = $_FILES['image']['name'];

    move_uploaded_file(
        $_FILES['image']['tmp_name'],
        "uploads/" . $image
    );
}

$description = $_POST['description'] ?? '';

$status = $_POST['status'] ?? 'active';

$totalSeats = (int)($_POST['totalSeats'] ?? 0);
$prizePool = $_POST['prizePool'] ?? '';

/* Basic Validation */

if (
    empty($title) ||
    empty($category) ||
    empty($organizerName) ||
    empty($date) ||
    empty($time) ||
    $totalSeats <= 0
) {

    echo json_encode([
        "title" => $title,
        "category" => $category,
        "organizerName" => $organizerName,
        "date" => $date,
        "time" => $time,
        "totalSeats" => $totalSeats
    ]);

    exit;
}

/* Event Mode Validation */

if (
    ($eventMode === "Offline" || $eventMode === "Hybrid") &&
    (empty($venue) || empty($location))
) {
    echo json_encode([
        "success" => false,
        "message" => "Venue and Location are required"
    ]);
    exit;
}

if (
    ($eventMode === "Online" || $eventMode === "Hybrid") &&
    empty($meetingLink)
) {
    echo json_encode([
        "success" => false,
        "message" => "Meeting Link is required"
    ]);
    exit;
}

/* Insert Query */

$stmt = $conn->prepare("
INSERT INTO events
(
title,
category,
organizer_name,
organizer_type,
location,
event_mode,
meeting_link,
registration_type,
participation_type,
min_team_size,
max_team_size,
access_type,
registration_deadline,
certificate_available,
featured_event,
date,
time,
venue,
price,
image,
description,
status,
total_seats,
prize_pool,college
)
VALUES
(
?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?
)
");

if (!$stmt) {
    die("Prepare Error: " . $conn->error);
}

$stmt->bind_param(
    "sssssssssiisssssssdsssiss",
    $title,
    $category,
    $organizerName,
    $organizerType,
    $location,
    $eventMode,
    $meetingLink,
    $registrationType,
    $participationType,
    $minTeamSize,
    $maxTeamSize,
    $accessType,
    $registrationDeadline,
    $certificateAvailable,
    $featuredEvent,
    $date,
    $time,
    $venue,
    $price,
    $image,
    $description,
    $status,
    $totalSeats,
    $prizePool,
    $college
);
if (!$stmt->execute()) {
    die("Execute Error: " . $stmt->error);
}

echo json_encode([
    "success" => true,
    "message" => "Event added successfully"
]);

$stmt->close();
$conn->close();

?>