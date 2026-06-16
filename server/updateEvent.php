<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
    http_response_code(200);
    exit();
}

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$id = $data["ID"];

$title = $data["title"];
$category = $data["category"];
$organizer_name = $data["organizer_name"];
$date = $data["date"];
$time = $data["time"];
$venue = $data["venue"];
$price = $data["price"];
$total_seats = $data["total_seats"];
$description = $data["description"];

$stmt = $conn->prepare(
"
UPDATE events
SET
title=?,
category=?,
organizer_name=?,
date=?,
time=?,
venue=?,
price=?,
total_seats=?,
description=?
WHERE ID=?
"
);

$stmt->bind_param(
"ssssssdisi",
$title,
$category,
$organizer_name,
$date,
$time,
$venue,
$price,
$total_seats,
$description,
$id
);

if($stmt->execute()){

    echo json_encode([
        "success" => true
    ]);

}else{

    echo json_encode([
        "success" => false,
        "message" => $stmt->error
    ]);
}

$stmt->close();
$conn->close();

?>