<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$email = $_GET["email"] ?? "";

$sql = "
SELECT

b.*,

e.image,

e.organizer_name,

e.date,

GROUP_CONCAT(
    bs.seat_number
    ORDER BY bs.seat_number
    SEPARATOR ', '
) AS selected_seats

FROM bookings b

LEFT JOIN events e
ON b.eventId = e.ID

LEFT JOIN booked_seats bs
ON b.id = bs.booking_id

WHERE b.email = ?

GROUP BY b.id

ORDER BY b.id DESC
";
$sql = "

SELECT

b.*,

e.image,
e.organizer_name,

e.date AS event_date,
e.time,
e.venue,
e.event_mode,

GROUP_CONCAT(
    bs.seat_number
    ORDER BY bs.seat_number
    SEPARATOR ', '
) AS selected_seats

FROM bookings b

LEFT JOIN events e
ON b.eventId = e.ID

LEFT JOIN booked_seats bs
ON b.id = bs.booking_id

WHERE b.email = ?

GROUP BY b.id

ORDER BY e.date ASC

";
$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "s",
    $email
);

$stmt->execute();

$result = $stmt->get_result();

$data = [];

while($row = $result->fetch_assoc()){

    $row["booking_status"] =
    "Confirmed";

    $data[] = $row;
}

echo json_encode($data);

$conn->close();

?>