import { useState,useEffect } from "react";
import {
  Container,
  Form,
  Button
} from "react-bootstrap";
import {
  useNavigate,
  useLocation,
  useParams
} from "react-router-dom";
import { Modal } from "react-bootstrap";

import "./Home.css";

function Booking() {

  const navigate = useNavigate();

  const { eventId } = useParams();

  const location = useLocation();
  const {
  event,
  selectedSeats = [],

  name: savedName = "",
  email: savedEmail = "",

  otpVerified: savedOtpVerified = false,
  generatedOtp: savedGeneratedOtp = "",

  timer: savedTimer = 0

} = location.state || {};

const userCollege =
localStorage.getItem(
"college"
);
const [name, setName] =
useState(savedName);

const [email, setEmail] =
useState(savedEmail);

const [generatedOtp, setGeneratedOtp] =
useState(savedGeneratedOtp);
const [otp, setOtp] = useState("");
const [otpVerified, setOtpVerified] =
useState(savedOtpVerified);

const [timer, setTimer] =
useState(savedTimer);

const [showSuccess, setShowSuccess] =
  useState(false);
  
const loggedInEmail =
localStorage.getItem(
  "userEmail"
);
  

  const [teamName, setTeamName] =
    useState("");

  const [members, setMembers] =
    useState([""]);
  

  if (!event) {
    return (
      <Container className="py-5 text-white">
        Event not found
      </Container>
    );
  }

 const addMember = () => {

if(
members.length >=
Number(event.max_team_size)
){
alert(
`Maximum ${event.max_team_size} members allowed`
);
return;
}

setMembers([
...members,
""
]);

};

  const updateMember = (index, value) => {

    const updated = [...members];

    updated[index] = value;

    setMembers(updated);

  };

  

const totalAmount =
event.registration_type === "Paid"
? selectedSeats.length *
Number(event.price)
: 0;
const handleSeatSelection = () => {

  navigate(
    `/select-seats/${eventId}`,
    {
      state: {
        event,
        selectedSeats,

        name,
        email,

        otpVerified,
        generatedOtp,

        timer
      }
    }
  );

};
const sendOtp = () => {

  if(email !== loggedInEmail){

    alert("Use your registered email");

    return;

  }

  fetch(
    "http://localhost/ticketshow/sendOtp.php",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email
      })
    }
  )
  .then(res => res.json())
  .then(data => {

    console.log(data);

    if(data.success){

      setGeneratedOtp(
        String(data.otp)
      );

      setTimer(120);

      setOtp("");

      setOtpVerified(false);

      alert(
        "OTP Sent Successfully"
      );

    }else{

      alert(
        data.message
      );

    }

  })
  .catch(err => {

    console.error(err);

    alert(
      "Failed to send OTP"
    );

  });

};

const verifyOtp = () => {

  if(timer <= 0){

    alert("OTP Expired");

    return;

  }

  if(
    otp.trim() ===
    String(generatedOtp)
  ){

    setOtpVerified(true);

    alert(
      "Email Verified"
    );

  }else{

    alert(
      "Invalid OTP"
    );

  }

};

  const handleConfirm = () => {

  if (!otpVerified) {

    alert("Verify Email First");

    return;

  }
if(
event.access_type ===
"College Only" &&

userCollege !==
event.college
){

alert(
"This event is only available for students of " +
event.college
);

return;
}
  if (selectedSeats.length === 0) {

    alert("Please select at least one seat");

    return;

  }
 if(event.participation_type === "Team"){

  if(
    selectedSeats.length <
    Number(event.min_team_size)
  ){
    alert(
      `Minimum ${event.min_team_size} members required`
    );
    return;
  }

  if(
    selectedSeats.length >
    Number(event.max_team_size)
  ){
    alert(
      `Maximum ${event.max_team_size} members allowed`
    );
    return;
  }

}
if(event.participation_type === "Both"){

  if(
    selectedSeats.length !== 1 &&
    (
      selectedSeats.length <
      Number(event.min_team_size)
      ||
      selectedSeats.length >
      Number(event.max_team_size)
    )
  ){

    alert(
      `Select either 1 seat or ${event.min_team_size}-${event.max_team_size} seats`
    );

    return;
  }

}
const deadline =
new Date(
event.registration_deadline
);

if(
new Date() > deadline
){

alert(
"Registration closed for this event"
);

return;
}

  fetch(
    "http://localhost/ticketshow/saveBooking.php",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({

        userName: name,

        email: email,

        eventId: event.ID,

        eventName: event.title,

        tickets: selectedSeats.length,

        totalCost: totalAmount,

        venue: event.venue,

        selectedSeats

      })

    }
  )
  .then(res => res.json())
  .then(data => {

    if (data.success) {

      fetch(
  "http://localhost/ticketshow/sendBookingMail.php",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({

      email,

      name,

      eventName:
      event.title,

      organizerName:
      event.organizer_name,

      venue:
      event.venue,

      location:
      event.location,

      eventMode:
      event.event_mode,

      eventDate:
      event.date,

      eventTime:
      event.time,

      description:
      event.description,

      imageFileName: event.image,
      seats:
      selectedSeats,

      tickets:
      selectedSeats.length,

      amount:
      totalAmount,
      meetingLink:
event.meeting_link,
certificateAvailable:
event.certificate_available,

prizePool:
event.prize_pool


    })
  }
)
.then(res => res.json())
.then(data => {

  console.log(
    "Mail Response:",
    data
  );

})
.catch(err => {

  console.error(
    "Mail Error:",
    err
  );

});

      setShowSuccess(true);

    } else {

      alert(data.message);

    }

  })
  .catch(err => {

    console.error(err);

    alert("Server Error");

  });

};

useEffect(() => {

  if(timer <= 0) return;

  const interval = setInterval(() => {

    setTimer(prev => {

      if(prev <= 1){

        clearInterval(interval);

        return 0;

      }

      return prev - 1;

    });

  }, 1000);

  return () => clearInterval(interval);

}, [timer]);

  return (
    <div className="main-container">

      <Container className="py-5">

        <div className="booking-card">

          <h2 className="text-center mb-4">
            Book Event
          </h2>

          {/* Event Details */}

          <div className="booking-section">

            <h5>Event Information</h5>

            <p>
              <strong>Title:</strong>{" "}
              {event.title}
            </p>

            <p>
              <strong>Organizer:</strong>{" "}
              {event.organizer_name}
            </p>

            <p>
              <strong>Category:</strong>{" "}
              {event.category}
            </p>

            <p>
              <strong>Mode:</strong>{" "}
              {event.event_mode}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {event.date}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {event.time}
            </p>

            {(event.event_mode === "Offline" ||
              event.event_mode === "Hybrid") && (
              <>
                <p>
                  <strong>Location:</strong>{" "}
                  {event.location}
                </p>

                <p>
                  <strong>Venue:</strong>{" "}
                  {event.venue}
                </p>
              </>
            )}

            {(event.event_mode === "Online" ||
              event.event_mode === "Hybrid") &&
              event.meeting_link && (
                <p>
                  <strong>Meeting Link:</strong>{" "}
                  <a
                    href={event.meeting_link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Join Meeting
                  </a>
                </p>
              )}

          </div>
          <div className="otp-section">

  <h5>Participant Details</h5>

  <Form.Control
    className="mb-3"
    placeholder="Full Name"
    value={name}
    onChange={(e) =>
      setName(e.target.value)
    }
  />

  <Form.Control
    className="mb-3"
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) =>
      setEmail(e.target.value)
    }
  />

  <Button
    variant="info"
    className="send-otp-btn"
    onClick={sendOtp}
  >
    Send OTP
  </Button>

  <Form.Control
    className="otp-input"
    placeholder="Enter OTP"
    value={otp}
    onChange={(e) =>
      setOtp(e.target.value)
    }
  />

  <Button
   className="verify-otp-btn mt-3"
    variant="success"
    onClick={verifyOtp}
  >
    Verify OTP
  </Button>
 <Button
  className="otp-timer"
  disabled={timer > 0}
  onClick={sendOtp}
>
  {timer > 0
    ? `Resend OTP in ${timer}s`
    : "Resend OTP"}
</Button>
{timer > 0 && (

  <p className="text-warning">

    OTP expires in:

    {Math.floor(timer / 60)}
    :
    {(timer % 60)
      .toString()
      .padStart(2,"0")}

  </p>

)}

  {otpVerified && (
    <p className="otp-verified">
      ✓ Email Verified
    </p>
  )}

</div>

{/* Seat Selection */}

<div className="booking-section">

  <h5>Seat Selection</h5>

  {selectedSeats.length > 0 && (
    <p>
      <strong>Selected:</strong>{" "}
      {selectedSeats.join(", ")}
    </p>
  )}

  <Button
    variant="danger"
    onClick={handleSeatSelection}
    className="mb-3"
  ></Button>

</div>

          {/* Payment Summary */}

          <div className="booking-section">

            <h5>Payment Summary</h5>

            <p>
              <strong>
                Registration:
              </strong>{" "}
              {event.registration_type}
            </p>

            {event.registration_type === "Free" ? (

<h4 className="text-success">
Free Registration
</h4>

) : (

<h4>
Total Amount : ₹{totalAmount}
</h4>

)}

            <p>
              <strong>
                Selected Seats:
              </strong>{" "}
              {selectedSeats.length}
            </p>

            <h4>
              Total Amount : ₹
              {totalAmount}
            </h4>

          </div>

          <Button
  variant="danger"
  size="lg"
  className="w-100"
  disabled={!otpVerified}
  onClick={handleConfirm}
>
  Confirm Booking
</Button>

        </div>

      </Container>
      <Modal
      className="booking-success-modal"
show={showSuccess}
onHide={() => {

  setShowSuccess(false);

  navigate("/userhome");

}}
centered
>

<Modal.Header closeButton>

<Modal.Title>
Booking Confirmed
</Modal.Title>

</Modal.Header>

<Modal.Body>

<h5>
{event.title}
</h5>

<p>
Name: {name}
</p>

<p>
Email: {email}
</p>

<p>
Seats:
{selectedSeats.join(", ")}
</p>

<p>
Total Amount:
₹{totalAmount}
</p>

<p className="text-success">

Booking Successful!

</p>

</Modal.Body>

</Modal>


    </div>
  );
}

export default Booking;