<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
$conn = new mysqli("localhost", "root", " ", "ticketshow");
if ($conn->connect_error) {
  die(json_encode(["success" => false, "message" => "DB connection failed"]));
}

$venue = $_POST['venue'] ?? '';
if (!$venue) {
  echo json_encode(["success" => false, "message" => "No venue given"]);
  exit;
}

// Debug: Return venue value
// echo json_encode(["received_venue" => $venue]); exit;

$stmt = $conn->prepare("SELECT seat_count FROM venues WHERE venue_name = ?");
$stmt->bind_param("s", $venue);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
  echo json_encode(["success" => true, "seats" => $row['seat_count']]);
} else {
  echo json_encode(["success" => false, "message" => "Venue not found", "venue" => $venue]);
}
$conn->close();
?>
