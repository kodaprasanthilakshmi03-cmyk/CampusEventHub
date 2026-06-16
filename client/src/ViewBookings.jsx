import React,
{
useEffect,
useState
}
from "react";

import {
Container,
Table,
Modal,
Button,
Form,
Badge
}
from "react-bootstrap";

import "./Home.css";

function ViewBookings(){

const [bookings,setBookings] =
useState([]);

const [search,setSearch] =
useState("");

const [show,setShow] =
useState(false);

const [selectedBooking,
setSelectedBooking] =
useState(null);
const college =
localStorage.getItem(
"college"
);

useEffect(()=>{

fetch(
`http://localhost/ticketshow/getAllBookings.php?college=${college}`
)

.then(res=>res.json())

.then(data=>{

setBookings(data);

});

},[]);

const getStatus = (
booking
)=>{

const today =
new Date();

const eventDate =
new Date(
booking.date
);

if(
booking.status ===
"inactive"
){
return "Cancelled";
}

if(
eventDate > today
){
return "Upcoming";
}

return "Completed";

};

const filteredBookings =
bookings.filter(
booking=>

booking.eventName
.toLowerCase()
.includes(
search.toLowerCase()
)

);

return(

<div className="main-container">

<Container className="py-5">

<h2 className="page-title">
View Bookings
</h2>

<Form.Control

className="booking-search mb-4"

placeholder="Search Event..."

value={search}

onChange={(e)=>

setSearch(
e.target.value
)

}

/>

<Table
responsive
className="booking-table"
>

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Event</th>

<th>Seats</th>

<th>Tickets</th>

<th>Amount</th>

<th>Status</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{filteredBookings.map(
booking=>(

<tr
key={booking.id}
>

<td>
{booking.id}
</td>

<td>
{booking.userName}
</td>

<td>
{booking.eventName}
</td>

<td>
{
booking.selected_seats
}
</td>

<td>
{
booking.tickets
}
</td>

<td>
₹{
booking.totalCost
}
</td>

<td>

<Badge
bg={
getStatus(
booking
) ===
"Upcoming"
?
"primary"
:
getStatus(
booking
) ===
"Cancelled"
?
"danger"
:
"success"
}

>

{
getStatus(
booking
)
}

</Badge>

</td>

<td>

<Button

variant="info"

size="sm"

onClick={()=>{

setSelectedBooking(
booking
);

setShow(true);

}}

>

View

</Button>

</td>

</tr>

))

}

</tbody>

</Table>

</Container>

<Modal

show={show}

onHide={()=>
setShow(false)
}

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
Booking ID:
</strong>

{
selectedBooking.id
}

</p>

<p>
<strong>
Participant:
</strong>

{
selectedBooking.userName
}

</p>

<p>
<strong>
Email:
</strong>

{
selectedBooking.email
}

</p>

<p>
<strong>
Event:
</strong>

{
selectedBooking.eventName
}

</p>

<p>
<strong>
Organizer:
</strong>

{
selectedBooking.organizer_name
}

</p>

<p>
<strong>
Date:
</strong>

{
selectedBooking.date
}

</p>

<p>
<strong>
Time:
</strong>

{
selectedBooking.time
}

</p>

<p>
<strong>
Venue:
</strong>

{
selectedBooking.venue
}

</p>

<p>
<strong>
Seats:
</strong>

{
selectedBooking.selected_seats
}

</p>

<p>
<strong>
Tickets:
</strong>

{
selectedBooking.tickets
}

</p>

<p>
<strong>
Amount:
</strong>

₹{
selectedBooking.totalCost
}

</p>

</>

)}

</Modal.Body>

</Modal>

</div>

);

}

export default ViewBookings;
