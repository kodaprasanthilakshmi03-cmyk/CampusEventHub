import React,
{
useEffect,
useState
}
from "react";

import {
Container,
Row,
Col,
Card
}
from "react-bootstrap";

import "./Home.css";

function Profile(){

const [profile,
setProfile] =
useState(null);

useEffect(()=>{

const email =
localStorage.getItem(
"userEmail"
);
const college =
localStorage.getItem(
"college"
);
fetch(
`http://localhost/ticketshow/getProfile.php?email=${email}`
)

.then(res=>res.json())

.then(data=>{

setProfile(data);

});

},[]);

if(!profile){

return (
<div className="text-light text-center py-5">
Loading...
</div>
);

}

return(

<div className="main-container">

<Container className="py-5">

<h2 className="profile-title">
My Profile
</h2>

<Card className="profile-card">

<div className="profile-avatar">

{profile.user.email
.charAt(0)
.toUpperCase()}

</div>

<h3>
{profile.user.email}
</h3>
<p>
College :
{" "}
{profile.user.college}
</p>
<p>
Role :
{" "}
{profile.user.role}
</p>

</Card>

</Container>

</div>

);

}

export default Profile;