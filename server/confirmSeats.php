<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", " ", "ticketshow");

if ($conn->connect_error) {
    echo json_encode([
        "success" => false,
        "message" => "DB connection failed"
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$eventId = $data['eventId'] ?? '';
$venue = $data['venue'] ?? '';
$seatsArray = $data['seats'] ?? [];

if (!$eventId || !$venue || empty($seatsArray)) {
    echo json_encode([
        "success" => false,
        "message" => "Missing required data"
    ]);
    exit;
}

$stmt = $conn->prepare(
    "INSERT INTO seat_bookings (event_id, venue_name, seat_no)
     VALUES (?, ?, ?)"
);

foreach ($seatsArray as $seat) {
    $stmt->bind_param("isi", $eventId, $venue, $seat);
    $stmt->execute();
}

echo json_encode([
    "success" => true,
    "message" => "Seats stored successfully"
]);

$stmt->close();
$conn->close();
?>