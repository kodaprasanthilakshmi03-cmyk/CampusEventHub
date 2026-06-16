// src/SeatLayout.jsx

import React, { useEffect, useState } from "react";
import "./home.css";
import { Container, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function SeatLayout() {

  const location = useLocation();
  const navigate = useNavigate();

  const {
  event,
  selectedSeats: existingSeats = [],

  name = "",
  email = "",

  otpVerified = false,
  generatedOtp = "",

  timer = 0

} = location.state || {};

  const [totalSeats, setTotalSeats] = useState(0);

  const [selectedSeats, setSelectedSeats] =
    useState(existingSeats);

  const [bookedSeats, setBookedSeats] =
    useState([]);

  if (!event) {
    return (
      <Container className="py-5 text-white">
        <h3>Event Not Found</h3>
      </Container>
    );
  }

  useEffect(() => {

    fetch(
      `http://localhost/ticketshow/getBookedSeats.php?eventId=${event.ID}`
    )
      .then((res) => res.json())
      .then((data) => {

        setBookedSeats(
          data.map(Number)
        );

      })
      .catch((err) => {

        console.error(
          "Error loading booked seats:",
          err
        );

      });

    setTotalSeats(
      Number(event.total_seats)
    );

  }, [event]);

  const toggleSeat = (seatNo) => {

 if (
  event.participation_type === "Team" ||
  event.participation_type === "Both"
) {

  if (
    selectedSeats.length >=
    Number(event.max_team_size)
  ) {

    alert(
      `Maximum ${event.max_team_size} seats allowed`
    );

    return;

    

}

    setSelectedSeats(prev => [
      ...prev,
      seatNo
    ]);

  }

};

 const confirmSeats = () => {
  if (
  event.participation_type === "Team"
) {

  if (
    selectedSeats.length <=
    Number(event.min_team_size)
  ) {

    alert(
      `Please select at least ${event.min_team_size} seats`
    );

    return;
  }

}

if (
  event.participation_type === "Both"
) {

  if (
    selectedSeats.length !== 1 &&
    (
      selectedSeats.length <=
      Number(event.min_team_size) ||
      selectedSeats.length >=
      Number(event.max_team_size)
    )
  ) {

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
"Registration deadline has expired"
);

return;
}
  navigate(
    `/booking/${event.ID}`,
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
  const totalAmount =
    event.registration_type === "Paid"
      ? selectedSeats.length *
        Number(event.price)
      : 0;

  return (
    <div className="main-container">

      <Container className="py-5">

        <div className="seat-layout-card">

          <h2 className="text-center seat-heading mb-4">
            Seat Selection
          </h2>

          <h5 className="event-title text-center mb-4">
            {event.title}
          </h5>
          {
(event.participation_type === "Team" ||
 event.participation_type === "Both") && (

<p className="text-center text-warning">

Maximum Team Size :
{" "}
{event.max_team_size}

</p>

)
}

          <div className="seat-grid">

            {Array.from(
              { length: totalSeats },
              (_, index) => {

                const seatNo =
                  index + 1;

                return (

                  <button
                    key={seatNo}
                    disabled={
                      bookedSeats.includes(
                        seatNo
                      )
                    }
                    className={`
                      seat-btn-grid
                      ${
                        selectedSeats.includes(
                          seatNo
                        )
                          ? "selected"
                          : ""
                      }
                      ${
                        bookedSeats.includes(
                          seatNo
                        )
                          ? "booked"
                          : ""
                      }
                    `}
                    onClick={() =>
                      toggleSeat(
                        seatNo
                      )
                    }
                  >
                    {seatNo}
                  </button>

                );

              }
            )}

          </div>

          <div className="selected-info mt-4">

            <h5>
              Selected Seats
            </h5>

            <p>

              {selectedSeats.length > 0
                ? [...selectedSeats]
                    .sort(
                      (a, b) =>
                        a - b
                    )
                    .join(", ")
                : "No seats selected"}

            </p>

            <p>

              <strong>
                Total Selected:
              </strong>{" "}

              {
                selectedSeats.length
              }

            </p>

            {event.registration_type ===
              "Paid" && (

              <h5>

                Total Amount : ₹
                {totalAmount}

              </h5>

            )}

          </div>

          <Button
            variant="danger"
            className="w-100 mt-3"
            disabled={
              selectedSeats.length === 0
            }
            onClick={confirmSeats}
          >
            Confirm Seats
          </Button>

        </div>

      </Container>

    </div>
  );
}

export default SeatLayout;