<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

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

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);

    exit;
}

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$userName = $data["userName"] ?? "";
$email = $data["email"] ?? "";
$eventId = (int)($data["eventId"] ?? 0);
$eventName = $data["eventName"] ?? "";
$tickets = (int)($data["tickets"] ?? 0);
$totalCost = (float)($data["totalCost"] ?? 0);
$venue = $data["venue"] ?? "";
$selectedSeats = $data["selectedSeats"] ?? [];

$bookingDate = date("Y-m-d");
/* Registration Deadline Check */

$deadlineStmt = $conn->prepare(
"
SELECT
registration_deadline
FROM events
WHERE ID = ?
"
);

$deadlineStmt->bind_param(
"i",
$eventId
);

$deadlineStmt->execute();

$deadlineResult =
$deadlineStmt->get_result();

$eventData =
$deadlineResult->fetch_assoc();

if(
!empty(
$eventData["registration_deadline"]
)
){

if(
strtotime(
$eventData["registration_deadline"]
) < time()
){

echo json_encode([

"success" => false,

"message" =>
"Registration deadline has expired"

]);

exit;

}

}

if (
    empty($userName) ||
    empty($email) ||
    $eventId <= 0 ||
    empty($eventName) ||
    empty($selectedSeats)
) {

    echo json_encode([
        "success" => false,
        "message" => "Missing required fields"
    ]);

    exit;
}

foreach ($selectedSeats as $seat) {

    $checkStmt = $conn->prepare(
        "SELECT id
         FROM booked_seats
         WHERE event_id = ?
         AND seat_number = ?"
    );

    $checkStmt->bind_param(
        "ii",
        $eventId,
        $seat
    );

    $checkStmt->execute();

    $result = $checkStmt->get_result();

    if ($result->num_rows > 0) {

        echo json_encode([
            "success" => false,
            "message" => "Seat $seat already booked"
        ]);

        exit;
    }
}

$stmt = $conn->prepare(
"
INSERT INTO bookings
(
    userName,
    email,
    eventId,
    eventName,
    tickets,
    totalCost,
    bookingDate,
    venue
)
VALUES
(
    ?,?,?,?,?,?,?,?
)
"
);

$stmt->bind_param(
    "ssisidss",
    $userName,
    $email,
    $eventId,
    $eventName,
    $tickets,
    $totalCost,
    $bookingDate,
    $venue
);

if (!$stmt->execute()) {

    echo json_encode([
        "success" => false,
        "message" => $stmt->error
    ]);

    exit;
}

$booking_id = $conn->insert_id;

foreach ($selectedSeats as $seat) {

    $seatStmt = $conn->prepare(
        "
        INSERT INTO booked_seats
        (
            booking_id,
            event_id,
            seat_number
        )
        VALUES
        (
            ?, ?, ?
        )
        "
    );

    $seatStmt->bind_param(
        "iii",
        $booking_id,
        $eventId,
        $seat
    );

    if (!$seatStmt->execute()) {

        echo json_encode([
            "success" => false,
            "message" => $seatStmt->error
        ]);

        exit;
    }
}

echo json_encode([
    "success" => true,
    "message" => "Booking Successful",
    "bookingId" => $booking_id
]);

$conn->close();

?>