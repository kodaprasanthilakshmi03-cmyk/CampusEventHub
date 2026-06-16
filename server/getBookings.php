<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

$college = $_GET["college"] ?? "";

$sql = "

SELECT

b.*,

e.college,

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

WHERE e.college = ?

GROUP BY b.id

ORDER BY b.bookingDate DESC

";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "s",
    $college
);

$stmt->execute();

$result = $stmt->get_result();

$bookings = [];

while(
$row = $result->fetch_assoc()
){

$bookings[] = $row;

}

echo json_encode($bookings);

$conn->close();

?>