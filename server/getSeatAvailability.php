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

$sql = "
SELECT
e.ID,
e.title,
e.organizer_name,
e.category,
e.total_seats,
COUNT(bs.id) AS booked_seats

FROM events e

LEFT JOIN booked_seats bs
ON e.ID = bs.event_id

GROUP BY e.ID

ORDER BY e.date ASC
";

$result = $conn->query($sql);

$data = [];

while ($row = $result->fetch_assoc()) {

    $booked =
    (int)$row["booked_seats"];

    $total =
    (int)$row["total_seats"];

    $available =
    $total - $booked;

    $occupancy =
    $total > 0
    ? round(($booked / $total) * 100)
    : 0;

    $row["available_seats"] =
    $available;

    $row["occupancy"] =
    $occupancy;

    $data[] = $row;
}

echo json_encode($data);

$conn->close();

?>