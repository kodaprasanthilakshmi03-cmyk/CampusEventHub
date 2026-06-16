import { useEffect, useState } from 'react';
import axios from 'axios';
import './Home.css';
function Entertainment() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost/ticketshow/getTwoEvents.php')
      .then(res => {
        setEvents(res.data || []);
      })
      .catch(err => {
        console.error("Error fetching events:", err);
      });
  }, []);

  return (
      <div className="bg-dark text-white min-vh-100">
    <div style={{ padding: '30px' }}>
      <h2 style={{ textAlign: 'center' }}>Entertainment Events</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {events.length > 0 ? (
          events.map(event => (
            <div key={event.id} style={{ margin: '20px', width: '250px' }}>
              <img
                src={`http://localhost/ticketshow/uploads/${event.image}`}
                alt={event.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }}
              />
              <h4 style={{ textAlign: 'center', marginTop: '10px' }}>{event.title}</h4>
            </div>
          ))
        ) : (
          <p>No entertainment events found.</p>
        )}
      </div>
    </div>
    </div>
  );
}

export default Entertainment;
