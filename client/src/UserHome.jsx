import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Navbar,
  Nav
} from "react-bootstrap";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import heroBanner from "./assets/hero.png";

import eventImg from "./assets/events.png";
import lsaImg from "./assets/lsa.png";
import bookImg from "./assets/bookings.png";

function UserHome() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
  events: 0,
  users: 0,
  bookings: 0,
  seats: 0
});

useEffect(() => {
  fetchStats();
}, []);
const [events,setEvents] = useState([]);
useEffect(() => {

  fetchStats();

  fetch("http://localhost/ticketshow/getEvents.php")
    .then((res) => res.json())
    .then((data) => setEvents(data));

}, []);
const [announcements, setAnnouncements] = useState([]);

useEffect(() => {
  fetch("http://localhost/ticketshow/getAnnouncements.php")
    .then((res) => res.json())
    .then((data) => setAnnouncements(data))
    .catch((err) => console.log(err));
}, []);
const [myBookings, setMyBookings] = useState([]);

useEffect(() => {

  fetch(
    `http://localhost/ticketshow/getMyBookings.php?email=${localStorage.getItem("userEmail")}`
  )
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    setMyBookings(data);
  })
  .catch((err) => console.log(err));

}, []);

const fetchStats = async () => {
  try {
    const res = await axios.get(
      "http://localhost/ticketshow/api.php?action=getStats"
    );

    setStats(res.data);
  } catch (err) {
    console.log(err);
  }
};

  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Navbar */}
      <Navbar
        bg="dark"
        variant="dark"
        expand="lg"
        sticky="top"
        className="px-4"
      >
        <Navbar.Brand
          onClick={() => navigate("/userhome")}
          style={{ cursor: "pointer" }}
        >
          CampusEventHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">

            <Nav.Link onClick={() => navigate("/userhome")}>
              Home
            </Nav.Link>

            <Nav.Link onClick={() => navigate("/events")}>
              Events
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/mybookings")}>
              My Bookings
            </Nav.Link>
            <Nav.Link onClick={() => navigate("/profile")}>
              Profile
            </Nav.Link>

            <Button
              variant="danger"
              className="ms-3"
              onClick={() => navigate("/")}
            >
              Logout
            </Button>

          </Nav>
        </Navbar.Collapse>
      </Navbar>

      <div className="main-container">

        {/* Hero Section */}
        <div className="home-hero">
  <img
    src={heroBanner}
    alt="Campus Events"
    className="hero-image"
  />
</div>

<Container className="hero-content text-center py-5">
  <h1>Discover Events Across Campuses</h1>

  <p className="lead">
    Find Workshops, Hackathons, Cultural Fests,
    Sports Competitions and Guest Lectures all in one place.
  </p>

  <Button
    variant="danger"
    size="lg"
    onClick={() => navigate("/events")}
  >
    Explore Events
  </Button>
</Container>

        {/* Explore Section */}
        <div className="py-5 explore-section">

          <h2 className="text-center mb-5">
            Explore CampusEventHub
          </h2>

          <Row xs={1} md={3} className="g-4">

            {/* Card 1 */}
            <Col>
              <Card className="feature-card-bms">
                <img
                  src={eventImg}
                  alt="Technical Events"
                />

                <div className="card-content">

                  <h4>Events</h4>

                  <p>
                    Explore Hackathons,
                    Coding Competitions,
                    AI Workshops and
                    Project Expos.
                  </p>

                  <Button
                    variant="danger"
                    onClick={() => navigate("/events")}
                  >
                    Explore
                  </Button>

                </div>
              </Card>
            </Col>

            {/* Card 2 */}
            <Col>
              <Card className="feature-card-bms">

                <img
                  src={lsaImg}
                  alt="Live Seat Availability"
                />

                <div className="card-content">

                  <h4>Live Seat Availability</h4>

                  <p>
                    View real-time seat availability
                    before registering for events.
                  </p>

                  <Button
                    variant="danger"
                    onClick={() => navigate("/availability")}
                  >
                    Check Seats
                  </Button>

                </div>
              </Card>
            </Col>

            {/* Card 3 */}
            <Col>
              <Card className="feature-card-bms">

                <img
                  src={bookImg}
                  alt="Campus Discoveries"
                />

                <div className="card-content">

                  <h4>My Bookings</h4>

<p>
  View your registered events,
  booking history and upcoming
  campus activities.
</p>

<Button
  variant="danger"
  onClick={() => navigate("/mybookings")}
>
  View Bookings
</Button>

                </div>
              </Card>
            </Col>

          </Row>
        </div>
        <Container className="py-5">
           <div className="home-section-card">

  <h2 className="text-center mb-5">
    Trending Events
  </h2>

  <Row className="g-4">

    {events.slice(0,6).map((event) => (

      <Col md={4} key={event.ID}>

        <Card className="event-mini-card">

          <Card.Body>

            <h4>{event.title}</h4>

            <p>
              {event.college_name}
              <br />
              {event.location}
            </p>

            <Button
              variant="danger"
              onClick={() => navigate("/events")}
            >
              View Details
            </Button>

          </Card.Body>

        </Card>

      </Col>

    ))}

  </Row>
  </div>

</Container>
<Container className="py-5">
   <div className="home-section-card">

  <h2 className="text-center mb-5">
    My Upcoming Events
  </h2>

  <Row className="g-4">

   {myBookings.length > 0 ? (

  myBookings.slice(0,3).map((booking) => (

   <Col md={4} key={booking.id}>

  <Card className="event-mini-card">

    <div className="card-content">

      <h4>
        {booking.eventName}
      </h4>
      <p>
  <strong>Event Date:</strong>
  {" "}
  {booking.event_date}
</p>
      <p>
         <strong>Event Venue:</strong>
         {" "}
        {booking.venue}
      </p>
      <p>
        <strong>Event Mode:</strong>
        {" "}
        {booking.event_mode}
      </p>

    </div>

  </Card>

</Col>

  ))

) : (

  <Col>
    <Card className="event-mini-card">
      <div className="card-content text-center">
        <h5>No Upcoming Events</h5>
        <p>You haven't booked any events yet.</p>
      </div>
    </Card>
  </Col>

)}
</Row>
          </div>


</Container>

        

        {/* Why Section */}
        <Container className="py-5">
           <div className="home-section-card">
          <h2 className="text-center mb-5">
    Statistics
  </h2>

  <Row className="g-4">

    <Col md={3}>
      <Card className="stats-card text-center">
        <div className="card-content">
          <h2>{stats.events}</h2>
          <p>Events</p>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card className="feature-card-bms text-center">
        <div className="card-content">
          <h2>{stats.seats}</h2>
<p>Reserved Seats</p>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card className="feature-card-bms text-center">
        <div className="card-content">
          <h2>{stats.bookings}</h2>
          <p>Bookings</p>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card className="feature-card-bms text-center">
        <div className="card-content">
          <h2>{stats.users}</h2>
          <p>Users</p>
        </div>
      </Card>
    </Col>

  </Row>
  </div>

</Container>
<Container className="py-5">
   <div className="home-section-card">

  <h2 className="text-center mb-5">
    Latest Announcements
  </h2>

  <Row className="g-4">

    {announcements.length > 0 ? (

      announcements.map((item) => (

        <Col md={4} key={item.id}>

          <Card className="announcement-card">

            <div className="card-content">

              <h5>{item.title}</h5>

              <p>{item.description}</p>

            </div>

          </Card>

        </Col>

      ))

    ) : (

      <Col>

        <Card className="announcement-card text-center">

          <div className="card-content">

            <h5>No Announcements Available</h5>

            <p>
              Stay tuned for upcoming updates and event news.
            </p>

          </div>

        </Card>

      </Col>

    )}

  </Row>
  </div>

</Container>
        {/* CTA Section */}
        <Container className="py-5">

          <div className="cta-section text-center">

            <h3>
              Ready to Explore Your Next Event?
            </h3>

            <p>
              Join workshops, hackathons and
              cultural events happening across campuses.
            </p>

            <Button
              variant="danger"
              size="lg"
              onClick={() => navigate("/events")}
            >
              Explore Events
            </Button>

          </div>

        </Container>

      </div>

      {/* Footer */}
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

export default UserHome;