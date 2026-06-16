import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignUp from "./SignUp";
import Login from "./Login";
import UserHome from "./UserHome";
import AdminHome from "./AdminHome";
import Events from "./Events";
import Booking from "./Booking";
import Entertainment from "./Entertainment";
import AddEvents from "./AddEvents";
import SeatAvailability from "./SeatAvailability";
import SeatLayout from "./SeatLayout";
import MyBookings from "./MyBookings";
import ManageEvents from "./ManageEvents";
import ViewBookings from "./ViewBookings";
import Profile from "./Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/userhome" element={<UserHome />} />
        <Route path="/adminhome" element={<AdminHome />} />
        <Route path="/events" element={<Events />} />
          <Route path="/booking/:eventId" element={<Booking />}/>
         <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/addEvent" element={<AddEvents />} />
          <Route path="/select-seats/:eventId" element={<SeatLayout />} />
           <Route path="/availability/" element={<SeatAvailability />} />
           <Route path="/mybookings" element={<MyBookings />}/>
           <Route path="/manageEvents" element={<ManageEvents />}/>
           <Route
path="/viewBookings"
element={<ViewBookings />}
/>
<Route path="/profile" element={<Profile />}/>
          
      </Routes>
    </BrowserRouter>
  );
}

export default App;
