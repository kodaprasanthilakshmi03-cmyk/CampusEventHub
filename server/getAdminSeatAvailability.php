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

    echo json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]);

    exit;
}

$email = $_GET["email"] ?? "";

if(empty($email)){

    echo json_encode([
        "success" => false,
        "message" => "Email required"
    ]);

    exit;
}

/* Get Admin College */

$userStmt = $conn->prepare(
"
SELECT college
FROM users
WHERE email = ?
"
);

$userStmt->bind_param(
    "s",
    $email
);

$userStmt->execute();

$userResult =
$userStmt->get_result();

$user =
$userResult->fetch_assoc();

if(!$user){

    echo json_encode([
        "success" => false,
        "message" => "User not found"
    ]);

    exit;
}

$college =
$user["college"];

/* Get Events of Same College */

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

WHERE e.college = ?

GROUP BY e.ID

ORDER BY e.date ASC

";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "s",
    $college
);

$stmt->execute();

$result =
$stmt->get_result();

$data = [];

while(
$row = $result->fetch_assoc()
){

    $booked =
    (int)$row["booked_seats"];

    $total =
    (int)$row["total_seats"];

    $available =
    $total - $booked;

    $occupancy =
    $total > 0
    ? round(
        ($booked / $total) * 100
      )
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