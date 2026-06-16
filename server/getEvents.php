<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$result = $conn->query(
    "SELECT * FROM events"
);

$events = [];

while($row = $result->fetch_assoc()){
    $events[] = $row;
}

echo json_encode($events);

$conn->close();

?>