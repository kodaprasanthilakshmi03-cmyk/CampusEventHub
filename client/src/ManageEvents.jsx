import React, {
useEffect,
useState
} from "react";

import {
Container,
Table,
Button,
Modal,
Form
} from "react-bootstrap";

import "./Home.css";

function ManageEvents() {

const [events,setEvents] =
useState([]);

const [show,setShow] =
useState(false);

const [editData,setEditData] =
useState(null);

const [search,setSearch] =
useState("");
const college =
localStorage.getItem(
"college"
);

const loadEvents = () => {

fetch(
`http://localhost/ticketshow/getAdminEvents.php?college=${college}`
)

.then(res=>res.json())

.then(data=>{

setEvents(data);

});

};

useEffect(()=>{

loadEvents();

},[]);

const handleDelete = (id) => {

if(
!window.confirm(
"Deactivate this event?"
)
){
return;
}

fetch(
"http://localhost/ticketshow/deleteEvent.php",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({
id
})
}
)

.then(res=>res.json())

.then(data=>{

alert(data.message);

loadEvents();

});

};

const handleUpdate = () => {

fetch(
"http://localhost/ticketshow/updateEvent.php",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify(
editData
)
}
)

.then(res=>res.json())

.then(data=>{

if(data.success){

alert(
"Event Updated"
);

setShow(false);

loadEvents();

}

});

};

const filteredEvents =
events.filter(event=>

event.title
.toLowerCase()
.includes(
search.toLowerCase()
)

);

return(

<div className="main-container">

<Container className="py-5">

<h2
className="text-center text-light mb-4"
>
Manage Events
</h2>

<Form.Control

placeholder="Search Event..."

className="manage-search mb-4"
value={search}

onChange={(e)=>
setSearch(
e.target.value
)
}

/>

<Table
  responsive
  className="manage-table"
>

<thead>

<tr>

<th>ID</th>

<th>Image</th>

<th>Title</th>

<th>Organizer</th>

<th>Date</th>

<th>Venue</th>

<th>Seats</th>

<th>Status</th>

<th>Actions</th>

</tr>

</thead>

<tbody>

{filteredEvents.map(
(event)=>(

<tr key={event.ID}>

<td>
{event.ID}
</td>

<td>

<img

src={`http://localhost/ticketshow/uploads/${event.image}`}

alt="event"

className="event-thumb"

/>

</td>

<td>
{event.title}
</td>

<td>
{event.organizer_name}
</td>

<td>
{event.date}
</td>

<td>
{event.venue}
</td>

<td>
{event.total_seats}
</td>

<td>

<span
className={
event.status ===
"active"
?
"status-active"
:
"status-inactive"
}

>

{event.status}

</span>

</td>

<td>

<Button

variant="info"

size="sm"

className="me-2"

onClick={()=>{

setEditData(event);

setShow(true);

}}

>

Edit

</Button>

<Button

variant="danger"

size="sm"

onClick={()=>
handleDelete(
event.ID
)
}

>

Deactivate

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

size="lg"

>

<Modal.Header closeButton>

<Modal.Title>

Edit Event

</Modal.Title>

</Modal.Header>

<Modal.Body>

{editData && (

<>

<Form.Control

className="mb-3"

value={
editData.title
}

onChange={(e)=>

setEditData({

...editData,

title:
e.target.value

})

}

/>

<Form.Control

className="mb-3"

value={
editData.organizer_name
}

onChange={(e)=>

setEditData({

...editData,

organizer_name:
e.target.value

})

}

/>

<Form.Control

className="mb-3"

value={
editData.venue
}

onChange={(e)=>

setEditData({

...editData,

venue:
e.target.value

})

}

/>

<Form.Control

className="mb-3"

value={
editData.price
}

onChange={(e)=>

setEditData({

...editData,

price:
e.target.value

})

}

/>

<Form.Control

as="textarea"

rows={4}

value={
editData.description
}

onChange={(e)=>

setEditData({

...editData,

description:
e.target.value

})

}

/>

</>

)}

</Modal.Body>

<Modal.Footer>

<Button
variant="secondary"
onClick={()=>
setShow(false)
}

>

Cancel </Button>

<Button
variant="success"
onClick={
handleUpdate
}

>

Save Changes </Button>

</Modal.Footer>

</Modal>

</div>

);

}

export default ManageEvents;
