<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET,POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = " ";
$dbname = "ticketshow";
// Create DB connection
$conn = new mysqli($host, $user, $pass, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Decode JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Get values from frontend
$userName = $data['userName'];
$email = $data['email'];
$eventId = $data['eventId'];
$eventName = $data['eventName'];
$tickets = $data['tickets'];
$totalCost = $data['totalCost'];
$venue = $data['venue'];

// ✅ Set timezone and today's date
date_default_timezone_set("Asia/Kolkata"); // Use your timezone
$bookingDate = date("Y-m-d");

// Optional: Prevent duplicate booking (adjust as needed)
$check = $conn->prepare("SELECT * FROM bookings WHERE eventName = ? AND eventId = ?");
$check->bind_param("si", $eventName, $eventId);
$check->execute();
$result = $check->get_result();

if ($result->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Booking already exists"]);
} else {
    $stmt = $conn->prepare("INSERT INTO bookings (userName, email, eventId, eventName, tickets, totalCost, bookingDate, venue) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssisidss", $userName, $email, $eventId, $eventName, $tickets, $totalCost, $bookingDate, $venue);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Booking successful"]);
    } else {
        echo json_encode(["success" => false, "message" => "Failed to book"]);
    }
}

$conn->close();
?>
