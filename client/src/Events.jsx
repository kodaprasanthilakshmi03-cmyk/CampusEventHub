import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import { Modal } from "react-bootstrap";


function Events() {
  const [events, setEvents] = useState([]);
  const [showDetails, setShowDetails] =
useState(false);

const [selectedEvent, setSelectedEvent] =
useState(null);


  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCollege, setSelectedCollege] = useState("All");
  const [selectedLocation, setSelectedLocation] =
  useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost/ticketshow/getEvents.php")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setEvents(data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredEvents = events.filter((event) => {
    
    const matchesSearch =
      event.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      event.category === selectedCategory;

    const matchesCollege =
      selectedCollege === "All" ||
      event.college === selectedCollege;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesCollege
    );
  });

  const handleBook = (event) => {
    navigate(
      `/booking/${event.ID}?name=${encodeURIComponent(
        event.title
      )}`,
      {
        state: {
          venue: event.venue,
          price: event.price,
        },
      }
    );
  };

  return (
    <div className="events-page">
      <Container className="py-5">

        <h2 className="text-center text-white mb-4">
          Explore Events
        </h2>

        {/* Search + Filters */}

        <div className="event-filter-card mb-5">

          <Form.Control
            type="text"
            placeholder="Search Events..."
            className="mb-3"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />

          <Row>

            <Col md={6}>
              <Form.Select
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(
                    e.target.value
                  )
                }
              >
                <option value="All">
                  All Categories
                </option>

                <option value="Technical Event">
                  Technical Event
                </option>

                <option value="Workshop">
                  Workshop
                </option>

                <option value="Hackathon">
                  Hackathon
                </option>

                <option value="Cultural Event">
                  Cultural Event
                </option>

                <option value="Sports">
                  Sports
                </option>

                <option value="Seminar">
                  Seminar
                </option>

                <option value="Guest Lecture">
                  Guest Lecture
                </option>

              </Form.Select>
            </Col>

            <Col md={6}>
              <Form.Select
                value={selectedCollege}
                onChange={(e) =>
                  setSelectedCollege(
                    e.target.value
                  )
                }
              >
                <option value="All">
                  All Colleges
                </option>

                <option value="ANITS">ANITS</option>

<option value="GVPCE">
GVPCE
</option>

<option value="Raghu Engineering College">
Raghu Engineering College
</option>

<option value="Gayatri Vidya Parishad">
Gayatri Vidya Parishad
</option>

<option value="Vignan">
Vignan
</option>

              </Form.Select>
            </Col>
            

          </Row>

        </div>

        <Row>

          {filteredEvents.length === 0 ? (

  <p className="text-center text-white">
    No matching events found.
  </p>

) : (

  filteredEvents.map((event) => {

    const registrationClosed =
      new Date() >
      new Date(event.registration_deadline);

    return (

      <Col
        md={4}
        className="mb-4"
        key={event.ID}
      >

        <Card className="feature-card-bms h-100">

          {event.image && (
            <Card.Img
              variant="top"
              src={`http://localhost/ticketshow/uploads/${event.image}`}
              alt={event.title}
            />
          )}

          <Card.Body>

            <Card.Title>
              {event.title}
            </Card.Title>

            <Card.Text>
              <strong>Organizer:</strong>{" "}
              {event.organizer_name}
              <br />
              <strong>Category:</strong>{" "}
              {event.category}
            </Card.Text>

            {registrationClosed && (
              <p className="text-danger fw-bold">
                Registration Closed
              </p>
            )}

            <div className="d-flex justify-content-between">

              <Button
                variant="outline-info"
                onClick={() => {
                  setSelectedEvent(event);
                  setShowDetails(true);
                }}
              >
                View Details
              </Button>

              <Button
                variant={
                  registrationClosed
                    ? "secondary"
                    : "danger"
                }
                disabled={registrationClosed}
                onClick={() =>
                  navigate(
                    `/booking/${event.ID}`,
                    {
                      state: { event }
                    }
                  )
                }
              >
                {registrationClosed
                  ? "Closed"
                  : "Book Now"}
              </Button>

            </div>

          </Card.Body>

        </Card>

      </Col>

    );

  })

)}
        </Row>

      </Container>
      <Modal
  show={showDetails}
  onHide={() => setShowDetails(false)}
  size="lg"
  centered
>

  <Modal.Header closeButton>

    <Modal.Title>
      {selectedEvent?.title}
    </Modal.Title>

  </Modal.Header>

  <Modal.Body>

    {selectedEvent && (
      <>

        <p>
          <strong>Organizer:</strong>{" "}
          {selectedEvent.organizer_name}
        </p>

        <p>
          <strong>Category:</strong>{" "}
          {selectedEvent.category}
        </p>

        <p>
          <strong>Location:</strong>{" "}
          {selectedEvent.location}
        </p>

        <p>
          <strong>Date:</strong>{" "}
          {selectedEvent.date}
        </p>

        <p>
          <strong>Time:</strong>{" "}
          {selectedEvent.time}
        </p>

        <p>
          <strong>Venue:</strong>{" "}
          {selectedEvent.venue}
        </p>

        <p>
          <strong>Event Mode:</strong>{" "}
          {selectedEvent.event_mode}
        </p>

        <p>
          <strong>Registration:</strong>{" "}
          {selectedEvent.registration_type}
        </p>

 

{selectedEvent.registration_type === "Paid" && (
  <p>
    <strong>Ticket Price:</strong>{" "}
    ₹{selectedEvent.price}
  </p>
)}

        <p>
          <strong>Participation:</strong>{" "}
          {selectedEvent.participation_type}
        </p>

        <p>
          <strong>Prize Pool:</strong>{" "}
          {selectedEvent.prize_pool}
        </p>

        <p>
          <strong>Seats:</strong>{" "}
          {selectedEvent.total_seats}
        </p>

        <p>
          <strong>Description:</strong>
        </p>

        <div className="modal-description">
  {selectedEvent.description}
</div>

      </>
    )}

  </Modal.Body>

  <Modal.Footer>

    <Button
      variant="secondary"
      onClick={() =>
        setShowDetails(false)
      }
    >
      Close
    </Button>

    <Button
      variant="danger"
      onClick={() =>
        handleBook(selectedEvent)
      }
    >
      Book Now
    </Button>

  </Modal.Footer>

</Modal>
    </div>
  );
}

export default Events;