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
"Prashu@03",
"ticketshow"
);

$data = json_decode(
file_get_contents("php://input"),
true
);

$title =
$data["title"] ?? "";

$description =
$data["description"] ?? "";

if(
empty($title) ||
empty($description)
){

echo json_encode([
"success"=>false,
"message"=>"Fill all fields"
]);

exit;
}

$stmt = $conn->prepare(
"
INSERT INTO announcements
(
title,
description,
status
)
VALUES
(
?,
?,
'active'
)
"
);

$stmt->bind_param(
"ss",
$title,
$description
);

$stmt->execute();

echo json_encode([
"success"=>true
]);

?>