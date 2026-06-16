import React, { useEffect, useState } from "react";
import {
Container,
Row,
Col,
Card,
Button,
ProgressBar,
Navbar,
Nav
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";
import addeventImg from "./assets/addEvents.png";
import manageImg from "./assets/manageEvents.png";
import viewImg from "./assets/View.png";


function AdminHome() {

const navigate = useNavigate();

const [stats, setStats] = useState({
events: 0,
users: 0,
bookings: 0
});

const [events, setEvents] = useState([]);
const [bookings, setBookings] = useState([]);
const [seatStats, setSeatStats] = useState([]);
const [title,setTitle] =
useState("");
const college =
localStorage.getItem(
"college"
);

const [description,
setDescription] =
useState("");

useEffect(() => {

axios.get(
`http://localhost/ticketshow/getStats.php?college=${college}`
)
  .then((res) => setStats(res.data))
  .catch((err) => console.log(err));

axios.get(
`http://localhost/ticketshow/getAdminEvents.php?college=${college}`
)
  .then((res) => setEvents(res.data))
  .catch((err) => console.log(err));

axios.get(
`http://localhost/ticketshow/getBookings.php?college=${college}`
)
  .then((res) => setBookings(res.data))
  .catch((err) => console.log(err));

const email =
localStorage.getItem(
"userEmail"
);

axios.get(
`http://localhost/ticketshow/getAdminSeatAvailability.php?email=${email}`
)
.then((res) => {

  if(Array.isArray(res.data)){
    setSeatStats(res.data);
  }else{
    console.log(res.data);
    setSeatStats([]);
  }

})
.catch((err)=>{
  console.log(err);
  setSeatStats([]);
});


}, []);

return (

<div className="d-flex flex-column min-vh-100">

  <Navbar
    bg="dark"
    variant="dark"
    expand="lg"
    sticky="top"
    className="px-4"
  >

    <Navbar.Brand
      style={{ cursor: "pointer" }}
      onClick={() => navigate("/adminhome")}
    >
      CampusEventHub Admin
    </Navbar.Brand>

    <Navbar.Toggle />

    <Navbar.Collapse>

      <Nav className="ms-auto">

        <Nav.Link
          onClick={() => navigate("/adminhome")}
        >
          Dashboard
        </Nav.Link>

        <Nav.Link
          onClick={() => navigate("/addEvent")}
        >
          Add Events
        </Nav.Link>

        <Nav.Link
          onClick={() => navigate("/viewBookings")}
        >
         View Bookings
        </Nav.Link>

        <Nav.Link
          onClick={() => navigate("/profile")}
        >
          Users
        </Nav.Link>

        <Button
          variant="danger"
          className="ms-3"
          onClick={() => {

            localStorage.clear();

            navigate("/");

          }}
        >
          Logout
        </Button>

      </Nav>

    </Navbar.Collapse>

  </Navbar>

  <div className="main-container">

    <Container className="admin-hero">

      <h1>
        CampusEventHub Control Center
      </h1>

      <p>
        Manage events, users and bookings
        from one centralized dashboard.
      </p>

    </Container>
    

     <div className="py-5 explore-section">

        <h2 className="text-center mb-5">
          Quick Actions
        </h2>

        <Row xs={1} md={3} className="g-4">

  {/* Card 1 */}
  <Col>
    <Card className="feature-card-bms">

      <img
        src={addeventImg}
        alt="Add Events"
      />

      <div className="card-content">

        <h4>Add Events</h4>

        <p>
          Create and publish new campus
          events, workshops, hackathons,
          seminars and competitions with
          complete event details.
        </p>

        <Button
          variant="danger"
          onClick={() => navigate("/addEvent")}
        >
          Add Event
        </Button>

      </div>

    </Card>
  </Col>

  {/* Card 2 */}
  <Col>
    <Card className="feature-card-bms">

      <img
        src={manageImg}
        alt="Manage Events"
      />

      <div className="card-content">

        <h4>Manage Events</h4>

        <p>
          Update event information,
          manage registrations, edit
          schedules and monitor event
          performance in real time.
        </p>

        <Button
          variant="danger"
          onClick={() => navigate("/manageEvents")}
        >
          Manage Events
        </Button>

      </div>

    </Card>
  </Col>

  {/* Card 3 */}
  <Col>
    <Card className="feature-card-bms">

      <img
        src={viewImg}
        alt="View Bookings"
      />

      <div className="card-content">

        <h4>View Bookings</h4>

        <p>
          Track attendee registrations,
          booked seats, participant details
          and booking history across all
          events.
        </p>

        <Button
          variant="danger"
          onClick={() => navigate("/viewBookings")}
        >
          View Bookings
        </Button>

      </div>

    </Card>
  </Col>

</Row>

      </div>

    <Container className="admin-section">

      <div className="home-section-card">

        <h2 className="text-center mb-5">
          Platform Health
        </h2>

        <Row className="g-4">

          <Col md={4}>
            <Card className="feature-card-bms stats-card">
              <div className="card-content text-center">
                <h2>{stats.events}</h2>
                <p>Total Events</p>
              </div>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="feature-card-bms stats-card">
              <div className="card-content text-center">
                <h2>{stats.users}</h2>
                <p>Total Users</p>
              </div>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="feature-card-bms stats-card">
              <div className="card-content text-center">
                <h2>{stats.bookings}</h2>
                <p>Total Bookings</p>
              </div>
            </Card>
          </Col>

        </Row>

      </div>

    </Container>

    

    <Container className="admin-section">

      <div className="home-section-card">

        <h2 className="text-center mb-5">
          Seat Occupancy
        </h2>

        {Array.isArray(seatStats) &&
  seatStats.slice(0, 5).map((event) => (

          <div
            key={event.ID}
            className="mb-4"
          >

            <div className="d-flex justify-content-between mb-2">

              <span>
                {event.title}
              </span>

              <span>
                {event.occupancy}%
              </span>

            </div>

            <ProgressBar
              now={event.occupancy}
            />

          </div>

        ))}

      </div>

    </Container>

    <Container className="admin-section">

      <div className="home-section-card">

        <h2 className="text-center mb-5">
          Recent Events
        </h2>

        <Row className="g-4">

          {events.slice(0, 6).map((event) => (

            <Col
              md={4}
              key={event.ID}
            >

              <Card className="feature-card-bms">

                <div className="card-content">

                  <h5>
                    {event.title}
                  </h5>

                  <p style={{
  color: "yellow",
  fontSize: "18px",
  fontWeight: "bold"
}}>
  Organizer: {event.organizer_name}
</p>

                  <p>
                    {event.date}
                  </p>

                </div>

              </Card>

            </Col>

          ))}

        </Row>

      </div>

    </Container>
    {/* Announcements */}

<Card className="announcement-card mb-5">

  <div className="announcement-header">

    <h3>
      Announcements
    </h3>

    <Button
      variant="danger"
    >
      Add Announcement
    </Button>

  </div>

  <input
type="text"
className="form-control mb-3"
placeholder="Announcement Title"
value={title}
onChange={(e)=>
setTitle(
e.target.value
)
}
/>

<textarea
className="announcement-textarea"
placeholder="Write announcement..."
value={description}
onChange={(e)=>
setDescription(
e.target.value
)
}
></textarea>

  <div className="text-end mt-3">

   <Button
variant="primary"
onClick={()=>{

fetch(
"http://localhost/ticketshow/saveAnnouncement.php",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:JSON.stringify({

title,
description

})
}
)

.then(res=>res.json())

.then(data=>{

if(data.success){

alert(
"Announcement Published"
);

setTitle("");
setDescription("");

}

});

}}
>
Publish
</Button>
  </div>

</Card>

    <Container className="admin-section">

      <div className="home-section-card">

        <h2 className="text-center mb-5">
          Recent Bookings
        </h2>

        <Row className="g-4">

          {bookings.slice(0, 6).map((booking) => (

            <Col
              md={4}
              key={booking.id}
            >

              <Card className="feature-card-bms">

                <div className="card-content">

                  <h5>
                    {booking.userName}
                  </h5>

                  <p>
                    {booking.eventName}
                  </p>

                  <p>
                    Seats :
                    {" "}
                    {booking.selected_seats}
                  </p>

                </div>

              </Card>

            </Col>

          ))}

        </Row>

      </div>

    </Container>

  </div>
  <footer className="footer mt-auto text-white py-4">

        <Container>

          <Row className="text-center text-md-start">

            <Col xs={12} md={6} className="mb-3 mb-md-0">

              <h5>Quick Links</h5>

              <ul className="list-unstyled">

                <li>
                  <a href="#about" className="text-white">
                    About Us
                  </a>
                </li>

                <li>
                  <a href="#contact" className="text-white">
                    Contact Us
                  </a>
                </li>

                <li>
                  <a href="#privacy" className="text-white">
                    Privacy Policy
                  </a>
                </li>

              </ul>

            </Col>

            <Col xs={12} md={6}>

              <h5>Follow Us</h5>

              <div className="social-icons">

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white me-3"
                >
                  <i className="fab fa-instagram"></i>
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white me-3"
                >
                  <i className="fab fa-twitter"></i>
                </a>

                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>

              </div>

            </Col>

          </Row>

          <div className="text-center mt-4">
            © 2025 CampusEventHub. All Rights Reserved.
            <br />
            Discover • Register • Attend
          </div>

        </Container>

      </footer>

</div>

);
}

export default AdminHome;
