import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Row, Col } from "react-bootstrap";
import "./Home.css";

function AddEvents() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const [organizerType, setOrganizerType] = useState("College");
const [organizerName, setOrganizerName] = useState("");

const [eventMode, setEventMode] = useState("Offline");
const [meetingLink, setMeetingLink] = useState("");

const [registrationType, setRegistrationType] = useState("Free");

const [participationType, setParticipationType] = useState("Individual");

const [minTeamSize, setMinTeamSize] = useState(1);
const [maxTeamSize, setMaxTeamSize] = useState(1);

const [accessType, setAccessType] = useState("Public");

const [certificateAvailable, setCertificateAvailable] = useState("No");

const [eventLevel, setEventLevel] = useState("College");

const [featuredEvent, setFeaturedEvent] = useState("No");

const [registrationDeadline, setRegistrationDeadline] = useState("");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [venue, setVenue] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState(null);

const maxDeadline =
  date && time
    ? `${date}T${time}`
    : "";
  const [description, setDescription] = useState("");

  const [status, setStatus] = useState("active");

  const [totalSeats, setTotalSeats] = useState(0);
  const [location, setLocation] = useState("");
const college =
localStorage.getItem(
  "college"
);
const [prizePool, setPrizePool] = useState("");

  const handleAddEvent = () => {
   console.log({
  title,
  category,
  organizerName,
  date,
  time
});
const eventDateTime = new Date(
  `${date}T${time}`
);

const deadlineDateTime = new Date(
  registrationDeadline
);

if (
  deadlineDateTime >= eventDateTime
) {
  alert(
    "Registration deadline must be BEFORE the event start time."
  );
  return;
}
    if (
  !title ||
  !category ||
  !organizerName ||
  !date ||
  !time 
) {
  alert("Please fill all required fields.");
  return;
}

if (registrationType === "Paid" && (!price || price <= 0)) {
  alert("Please enter ticket price.");
  return;
}
  const formData = new FormData();

formData.append("title", title);
formData.append("category", category);
formData.append("organizerName", organizerName);
formData.append("organizerType", organizerType);
formData.append("location", location);
formData.append("eventMode", eventMode);
formData.append("meetingLink", meetingLink);
formData.append("registrationType", registrationType);
formData.append("participationType", participationType);
formData.append("minTeamSize", minTeamSize);
formData.append("maxTeamSize", maxTeamSize);
formData.append("accessType", accessType);
formData.append("registrationDeadline", registrationDeadline);
formData.append("certificateAvailable", certificateAvailable);
formData.append("featuredEvent", featuredEvent);
formData.append("date", date);
formData.append("time", time);
formData.append("venue", venue);
formData.append("price", price);
formData.append("description", description);
formData.append("status", status);
formData.append("totalSeats", totalSeats);
formData.append("prizePool", prizePool);
formData.append(
  "college",
  college
);

/* Image File */
formData.append("image", image);

fetch("http://localhost/ticketshow/addEvent.php", {
  method: "POST",
  body: formData,
})
  .then((res) => res.text())
  .then((data) => {
    console.log("PHP Response:");
    console.log(data);
    alert(data);
  })
  .catch((err) => {
    console.error(err);
    alert("Server connection error");
  });
};
  return (
    <div className="main-container text-white min-vh-100">
      <Container className="py-5">
        <div className="event-form-card">

        <h2 className="mb-4 text-center">
          Add New Event
        </h2>

        <Form>

          <Row>

           <Col lg={6} md={6} sm={12}>
              <Form.Group className="mb-3">
                <Form.Label>Event Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter Event Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Form.Group>
            </Col>

           <Col lg={6} md={6} sm={12}>
  <Form.Group className="mb-3">
    <Form.Label>Category</Form.Label>

    <Form.Control
      type="text"
      placeholder="Technical Event / Workshop / Hackathon"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    />
  </Form.Group>
</Col>

          </Row>

          <Row>

  <Col lg={6} md={6} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label>Organizer Type</Form.Label>

      <Form.Select
        value={organizerType}
        onChange={(e)=>setOrganizerType(e.target.value)}
      >
        <option>Department</option>
<option>Student Club</option>
<option>Technical Society</option>
<option>Professional Chapter</option>
<option>Event Committee</option>
<option>Research Group</option>
      </Form.Select>

    </Form.Group>
  </Col>

  <Col lg={6} md={6} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label>Organizer Name</Form.Label>

      <Form.Control
        type="text"
        placeholder="Enter Organizer Name"
        value={organizerName}
        onChange={(e)=>setOrganizerName(e.target.value)}
      />

    </Form.Group>
  </Col>
</Row>
<Row>

  <Col lg={12} md={12} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label>Event Mode</Form.Label>

      <Form.Select
        value={eventMode}
        onChange={(e) => setEventMode(e.target.value)}
      >
        <option value="Offline">Offline</option>
        <option value="Online">Online</option>
        <option value="Hybrid">Hybrid</option>
      </Form.Select>

    </Form.Group>
  </Col>

  {/* OFFLINE */}
  {eventMode === "Offline" && (
    <>
      <Col lg={6} md={6} sm={12}>
        <Form.Group className="mb-3">
          <Form.Label>Venue</Form.Label>
          <Form.Control
            type="text"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Enter Venue"
          />
        </Form.Group>
      </Col>

      <Col lg={6} md={6} sm={12}>
        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Control
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter Location"
          />
        </Form.Group>
      </Col>
    </>
  )}

  {/* ONLINE */}
  {eventMode === "Online" && (
    <Col lg={12} md={12} sm={12}>
      <Form.Group className="mb-3">
        <Form.Label>Meeting Link</Form.Label>
        <Form.Control
          type="text"
          value={meetingLink}
          onChange={(e) => setMeetingLink(e.target.value)}
          placeholder="Zoom / Google Meet Link"
        />
      </Form.Group>
    </Col>
  )}

  {/* HYBRID */}
  {eventMode === "Hybrid" && (
    <>
      <Col lg={6} md={6} sm={12}>
        <Form.Group className="mb-3">
          <Form.Label>Venue</Form.Label>
          <Form.Control
            type="text"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Enter Venue"
          />
        </Form.Group>
      </Col>

      <Col lg={6} md={6} sm={12}>
        <Form.Group className="mb-3">
          <Form.Label>Location</Form.Label>
          <Form.Control
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter Location"
          />
        </Form.Group>
      </Col>

      <Col lg={12} md={12} sm={12}>
        <Form.Group className="mb-3">
          <Form.Label>Meeting Link</Form.Label>
          <Form.Control
            type="text"
            value={meetingLink}
            onChange={(e) => setMeetingLink(e.target.value)}
            placeholder="Zoom / Google Meet Link"
          />
        </Form.Group>
      </Col>
    </>
  )}

</Row>
          <Row>

            <Col lg={6} md={6} sm={12}>
              <Form.Group className="mb-3">
                <Form.Label>Date</Form.Label>

                <Form.Control
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </Form.Group>
            </Col>

            <Col lg={6} md={6} sm={12}>
              <Form.Group className="mb-3">
                <Form.Label>Time</Form.Label>

                <Form.Control
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
              </Form.Group>
            </Col>

          </Row>
          <Row>
           

   <Col lg={6} md={6} sm={12}>

    <Form.Group className="mb-3">

      <Form.Label>Registration Deadline</Form.Label>

     <Form.Control
  type="datetime-local"
  value={registrationDeadline}
  max={maxDeadline}
  onChange={(e) =>
    setRegistrationDeadline(
      e.target.value
    )
  }
/>

    </Form.Group>

  </Col>
  <Col lg={6} md={6} sm={12}>

    <Form.Group className="mb-3">

      <Form.Label>Access Type</Form.Label>

      <Form.Select
        value={accessType}
        onChange={(e)=>setAccessType(e.target.value)}
      >
        <option value="Public">Public</option>
        <option value="College Only">College Only</option>
      </Form.Select>

    </Form.Group>

  </Col>


</Row>
<Row>

  <Col
    lg={registrationType === "Paid" ? 6 : 12}
    md={registrationType === "Paid" ? 6 : 12}
    sm={12}
  >
    <Form.Group className="mb-3">

      <Form.Label>Registration Type</Form.Label>

      <Form.Select
        value={registrationType}
        onChange={(e) => setRegistrationType(e.target.value)}
      >
        <option value="Free">Free</option>
        <option value="Paid">Paid</option>
      </Form.Select>

    </Form.Group>
  </Col>

  {registrationType === "Paid" && (
    <Col lg={6} md={6} sm={12}>

      <Form.Group className="mb-3">

        <Form.Label>Ticket Price (₹)</Form.Label>

        <Form.Control
          type="number"
          min="1"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter ticket price"
        />

      </Form.Group>

    </Col>
  )}

</Row>
 
  <Row>
<Col lg={12} md={12} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label>Participation Type</Form.Label>

      <Form.Select
        value={participationType}
        onChange={(e)=>setParticipationType(e.target.value)}
      >
        <option value="Individual">Individual</option>
        <option value="Team">Team</option>
        <option value="Both">Both</option>
      </Form.Select>

    </Form.Group>
  </Col>
  
{participationType !== "Individual" && (
  <>
<Col lg={6} md={6} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label>Minimum Team Size</Form.Label>

      <Form.Control
        type="number"
        value={minTeamSize}
        onChange={(e)=>setMinTeamSize(e.target.value)}
      />

    </Form.Group>
  </Col>
<Col lg={6} md={6} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label>Maximum Team Size</Form.Label>

      <Form.Control
        type="number"
        value={maxTeamSize}
        onChange={(e)=>setMaxTeamSize(e.target.value)}
      />

    </Form.Group>
  </Col>
</>
)}
</Row>
<Row>

  <Col lg={6} md={6} sm={12}>

    <Form.Group className="mb-3">

      <Form.Label>Certificate Available</Form.Label>

      <Form.Select
        value={certificateAvailable}
        onChange={(e)=>setCertificateAvailable(e.target.value)}
      >
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </Form.Select>

    </Form.Group>

  </Col>
   <Col lg={6} md={6} sm={12}>
  <Form.Group className="mb-3">
  <Form.Label>Prize Pool</Form.Label>

  <Form.Control
    type="text"
    value={prizePool}
    onChange={(e) => setPrizePool(e.target.value)}
    placeholder="Ex: ₹10,000 / Certificates"
  />
</Form.Group>
</Col>
</Row>
<Row>
  <Col lg={6} md={6} sm={12}>
    <Form.Group className="mb-3">
      <Form.Label>Total Seats</Form.Label>

      <Form.Control
        type="number"
        min="1"
        value={totalSeats}
        onChange={(e) => setTotalSeats(e.target.value)}
        placeholder="Enter total seats"
      />
    </Form.Group>
  </Col>
<Col lg={6} md={6} sm={12}>

    <Form.Group className="mb-3">

      <Form.Label>Featured Event</Form.Label>

      <Form.Select
        value={featuredEvent}
        onChange={(e)=>setFeaturedEvent(e.target.value)}
      >
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </Form.Select>

    </Form.Group>

  </Col>

</Row>
<Row>
  <Col lg={12} md={12} sm={12}>
    <Form.Group className="mb-3">

      <Form.Label className="upload-label">
        Event Image
      </Form.Label>

      <Form.Control
        type="file"
        accept="image/*"
        className="image-upload"
        onChange={(e) => {
          if (e.target.files[0]) {
            setImage(e.target.files[0]);
          }
        }}
      />

      {/* Preview Image */}
      {image && (
        <div className="image-preview">
          <img
            src={URL.createObjectURL(image)}
            alt="Preview"
          />
        </div>
      )}

    </Form.Group>
  </Col>
</Row>
      <Row> 
        <Col lg={12} md={12} sm={12}>

          <Form.Group className="mb-4">
            <Form.Label>Description</Form.Label>

            <Form.Control
              as="textarea"
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter Event Description"
            />
          </Form.Group>
          </Col>
</Row> 
          <Row className="justify-content-center mt-4">
  <Col xs="auto">
    <Button
      variant="danger"
      size="lg"
      onClick={handleAddEvent}
      className="me-3"
    >
      Add Event
    </Button>

    <Button
      variant="danger"
      size="lg"
      onClick={() => navigate("/adminhome")}
    >
      Back to Home
    </Button>
  </Col>
</Row>

        </Form>
        </div>

      </Container>
    </div>
  );
}

export default AddEvents;
