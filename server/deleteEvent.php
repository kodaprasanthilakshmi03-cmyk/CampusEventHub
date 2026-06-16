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

$id = $data["id"] ?? 0;

if($id <= 0){

    echo json_encode([
        "success" => false,
        "message" => "Invalid Event ID"
    ]);

    exit;
}

$stmt = $conn->prepare(
"
UPDATE events
SET status='inactive'
WHERE ID=?
"
);

$stmt->bind_param(
"i",
$id
);

if($stmt->execute()){

    echo json_encode([
        "success" => true,
        "message" => "Event Deactivated"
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