import React,
{
useEffect,
useState
}
from "react";

import {
Container,
Row,
Col,
Card,
Badge,
Button,
Modal
}
from "react-bootstrap";

import "./Home.css";

function MyBookings() {

const [bookings,setBookings] =
useState([]);

const [selectedBooking,
setSelectedBooking] =
useState(null);

const [show,
setShow] =
useState(false);

const email =
localStorage.getItem(
"userEmail"
);

useEffect(()=>{

fetch(
`http://localhost/ticketshow/getMyBookings.php?email=${email}`
)

.then(res=>res.json())

.then(data=>{

setBookings(data);

});

},[]);

return(

<div className="main-container">

<Container className="py-5">

<h2
className="text-center text-light mb-5"
>
My Bookings
</h2>

<Row>

{bookings.length===0 ? (

<h5
className="text-center text-light"
>
No Bookings Found
</h5>

) : (

bookings.map((booking)=>(

<Col
md={4}
className="mb-4"
key={booking.id}
>

<Card className="booking-history-card">

<Card.Img

variant="top"

src={`http://localhost/ticketshow/uploads/${booking.image}`}

/>

<Card.Body>

<Card.Title>

{booking.eventName}

</Card.Title>

<Card.Text>

<strong>
Organizer:
</strong>

{" "}

{booking.organizer_name}

<br/>

<strong>
Date:
</strong>

{" "}

{booking.date}

<br/>

<strong>
Seats:
</strong>

{" "}

{booking.selected_seats}

<br/>

<strong>
Amount:
</strong>

₹{booking.totalCost}

</Card.Text>

<Badge
bg={
booking.booking_status ===
"Confirmed"
?
"success"
:
"danger"
}
>
{booking.booking_status}
</Badge>

<div className="mt-3">

<Button
variant="danger"
onClick={() => {

  console.log(booking);

  setSelectedBooking(
    booking
  );

  setShow(true);

}}
>
View Details
</Button>

</div>

</Card.Body>

</Card>

</Col>

))

)}

</Row>

</Container>

<Modal

show={show}

onHide={()=>setShow(false)}

centered

>

<Modal.Header closeButton>

<Modal.Title>

Booking Details

</Modal.Title>

</Modal.Header>

<Modal.Body>

{selectedBooking && (

<>

<p>

<strong>
Event:
</strong>

{" "}

{selectedBooking.eventName}

</p>

<p>

<strong>
Name:
</strong>

{" "}

{selectedBooking.userName}

</p>

<p>

<strong>
Email:
</strong>

{" "}

{selectedBooking.email}

</p>

<p>

<strong>
Seats:
</strong>

{" "}

{selectedBooking.selected_seats}

</p>

<p>

<strong>
Amount:
</strong>

₹{selectedBooking.totalCost}

</p>

<Badge
bg={
selectedBooking.booking_status ===
"Confirmed"
?
"success"
:
"danger"
}
>
{selectedBooking.booking_status}
</Badge>

</>

)}

</Modal.Body>

</Modal>

</div>

);

}

export default MyBookings;