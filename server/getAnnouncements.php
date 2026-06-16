<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
"localhost",
"root",
"Prashu@03",
"ticketshow"
);

$result = $conn->query(
"
SELECT *
FROM announcements
WHERE status='active'
ORDER BY created_at DESC
"
);

$data = [];

while(
$row =
$result->fetch_assoc()
){
$data[] = $row;
}

echo json_encode($data);

?>