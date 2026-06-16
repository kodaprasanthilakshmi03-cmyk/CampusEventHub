import React,
{
useEffect,
useState
}
from "react";

import {
Container,
Card,
Row,
Col,
ProgressBar,
Button,
Modal
}
from "react-bootstrap";

function SeatAvailability(){

const [events,setEvents] =
useState([]);

const [show,setShow] =
useState(false);

const [seatMap,setSeatMap] =
useState(null);

useEffect(()=>{

fetch(
"http://localhost/ticketshow/getSeatAvailability.php"
)
.then(res=>res.json())
.then(data=>setEvents(data));

},[]);

const openSeatMap =
(eventId)=>{

fetch(
`http://localhost/ticketshow/getSeatMap.php?eventId=${eventId}`
)
.then(res=>res.json())
.then(data=>{

setSeatMap(data);

setShow(true);

});

};

return(

<div className="main-container">

<Container className="py-5">

<h2
className="text-center text-light mb-5"
>
Live Seat Availability
</h2>

<Row>

{events.map(event=>(

<Col
md={4}
className="mb-4"
key={event.ID}
>

<Card
className="feature-card-bms"
>

<Card.Body>

<Card.Title>

{event.title}

</Card.Title>

<p>

<strong>
Organizer:
</strong>

{" "}

{event.organizer_name}

</p>

<p>

<strong>
Available:
</strong>

{" "}

{event.available_seats}

/

{event.total_seats}

</p>

<p>

<strong>
Occupancy:
</strong>

{" "}

{event.occupancy}%

</p>

<ProgressBar
now={event.occupancy}
/>

<Button
className="mt-3 w-100"
variant="danger"
onClick={()=>
openSeatMap(
event.ID
)
}
>

View Seat Map

</Button>

</Card.Body>

</Card>

</Col>

))}

</Row>

</Container>

<Modal
show={show}
onHide={()=>
setShow(false)
}
size="lg"
centered
>

<Modal.Header closeButton>

<Modal.Title>

Seat Map

</Modal.Title>

</Modal.Header>

<Modal.Body>

{seatMap && (

<div
style={{
display:"grid",
gridTemplateColumns:
"repeat(10,1fr)",
gap:"10px"
}}
>

{Array.from(
{
length:
seatMap.totalSeats
},
(_,i)=>{

const seatNo =
i+1;

const booked =
seatMap.bookedSeats.includes(
seatNo
);

return(

<div
key={seatNo}
className={
booked
?
"seat-booked"
:
"seat-available"
}
>

{seatNo}

</div>

);

}
)}

</div>

)}

</Modal.Body>

</Modal>

</div>

);

}

export default SeatAvailability;