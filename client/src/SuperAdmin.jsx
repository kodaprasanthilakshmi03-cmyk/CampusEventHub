import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  Navbar,
  Nav,
  Table,
  ProgressBar
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";

function AdminHome() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [popularEvent, setPopularEvent] = useState(null);
const [collegeRanking, setCollegeRanking] = useState([]);
const [categories, setCategories] = useState([]);
const [locations, setLocations] = useState([]);
const [upcomingEvents, setUpcomingEvents] = useState([]);
const [seatStats, setSeatStats] = useState([]);

  const [stats, setStats] = useState({
    events: 0,
    users: 0,
    bookings: 0,
    colleges: 0
  });

  useEffect(() => {

    axios
      .get("http://localhost/ticketshow/getEvents.php")
      .then((res) => setEvents(res.data))
      .catch((err) => console.log(err));


    axios
      .get("http://localhost/ticketshow/getBookings.php")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));
  }, []);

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
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/adminhome")}
        >
          CampusEventHub Admin Panel
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center">

            <Nav.Link onClick={() => navigate("/adminhome")}>
              Dashboard
            </Nav.Link>

            <Nav.Link onClick={() => navigate("/events")}>
              Events
            </Nav.Link>

            <Nav.Link onClick={() => navigate("/bookings")}>
              Bookings
            </Nav.Link>

            <Nav.Link onClick={() => navigate("/users")}>
              Users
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
        <Container className="admin-hero">

  <h1>CampusEventHub Control Center</h1>

  <p>
    Manage Events, Users, Registrations and College Activities
    from one centralized dashboard.
  </p>

</Container>

        {/* Stats Cards */}
        <Container className="admin-section">
          <div className="home-section-card">


  <h2 className="text-center mb-5">
    Platform Health
  </h2>

  <Row className="g-4">

    <Col md={3}>
      <Card className="feature-card-bms stats-card">
        <div className="card-content">
          <h2>{stats.events}</h2>
          <p>Total Events</p>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card className="feature-card-bms stats-card">
        <div className="card-content">
          <h2>{stats.users}</h2>
          <p>Total Users</p>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card className="feature-card-bms stats-card">
        <div className="card-content">
          <h2>{stats.bookings}</h2>
          <p>Total Bookings</p>
        </div>
      </Card>
    </Col>

  </Row>
  </div>

</Container>

        {/* Quick Actions */}
       <Container className="admin-section">
         <div className="home-section-card">

  <h2 className="text-center mb-5">
    Quick Actions
  </h2>

  <Row className="g-4">

    <Col md={3}>
      <Card
        className="feature-card-bms action-card"
        onClick={() => navigate("/addEvent")}
      >
        <div className="card-content text-center">
          <h2>➕</h2>
          <h5>Add Event</h5>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card
        className="feature-card-bms action-card"
        onClick={() => navigate("/events")}
      >
        <div className="card-content text-center">
          <h2>🎟</h2>
          <h5>Manage Events</h5>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card
        className="feature-card-bms action-card"
        onClick={() => navigate("/bookings")}
      >
        <div className="card-content text-center">
          <h2>📋</h2>
          <h5>Bookings</h5>
        </div>
      </Card>
    </Col>

    <Col md={3}>
      <Card
        className="feature-card-bms action-card"
        onClick={() => navigate("/users")}
      >
        <div className="card-content text-center">
          <h2>👥</h2>
          <h5>Users</h5>
        </div>
      </Card>
    </Col>

  </Row>
  </div>

</Container>

        {/* Event Management */}
<Container className="admin-section">

  <div className="home-section-card">

    <h2 className="admin-section-title text-center mb-5">
      💺 Seat Occupancy Leaderboard
    </h2>

    <div className="seat-leaderboard">

      {seatStats.map((event,index)=>(

        <div key={index} className="mb-4">

          <div className="d-flex justify-content-between mb-2">

            <span>{event.title}</span>

            <span>{event.fillPercentage}%</span>

          </div>

          <ProgressBar now={event.fillPercentage} />

        </div>

      ))}

    </div>

  </div>

</Container>
<Container className="admin-section">
 <div className="home-section-card">
  <h2 className="text-center mb-5">
    Recent Events
  </h2>

  <Row className="g-4">

    {events.slice(0,4).map((event,index)=>(

      <Col md={3} key={index}>

        <Card className="feature-card-bms recent-event-card">

          <div className="card-content">

            <h5>{event.title}</h5>

            <p>{event.college_name}</p>

          </div>

        </Card>

      </Col>

    ))}

  </Row>
</div>
</Container>
        {/* Booking Summary */}
        <Container className="pb-5">
           <div className="home-section-card">

          <h2 className="text-center mb-5">
            Booking Summary
          </h2>

          <Row className="g-4">

            <Col md={4}>
              <Card className="feature-card-bms text-center">
                <div className="card-content">
                  <h2>{bookings.length}</h2>
                  <p>Total Bookings</p>
                </div>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="feature-card-bms text-center">
                <div className="card-content">
                  <h2>{users.length}</h2>
                  <p>Registered Users</p>
                </div>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="feature-card-bms text-center">
                <div className="card-content">
                  <h2>{events.length}</h2>
                  <p>Available Events</p>
                </div>
              </Card>
            </Col>

          </Row>
</div>
        </Container>

      </div>

      {/* Footer */}
      <footer className="footer mt-auto text-white py-4">

        <Container>

          <div className="text-center">

            © 2026 CampusEventHub Admin Dashboard

            <br />

            Manage • Monitor • Grow

          </div>

        </Container>

      </footer>

    </div>
  );
}

export default AdminHome;