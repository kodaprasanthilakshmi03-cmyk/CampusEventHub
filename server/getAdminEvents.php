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

$stmt = $conn->prepare(
"
SELECT *
FROM events
WHERE college = ?
ORDER BY ID DESC
"
);

$stmt->bind_param(
"s",
$college
);

$stmt->execute();

$result =
$stmt->get_result();

$events = [];

while(
$row =
$result->fetch_assoc()
){
    $events[] = $row;
}

echo json_encode($events);

$conn->close();

?>