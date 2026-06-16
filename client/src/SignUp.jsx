import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  FaEye,
  FaEyeSlash,
  FaChevronDown,
} from "react-icons/fa";
import "./Login.css";
import logo from "./assets/auth.png";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState("user");
  const [college, setCollege] =useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
const [customCollege,
setCustomCollege] =
useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (
college === "other" &&
!customCollege.trim()
){
setError(
"Please enter college name"
);
return;
}

    try {
      const res = await axios.post(
        "http://localhost/ticketshow/api.php?action=register",
        {
          email,
          password,
          role,
          college:
college === "other"
? customCollege
: college

        }
      );

      if (res.data.success) {

  localStorage.setItem(
    "userEmail",
    email
  );

  localStorage.setItem(
    "college",
    college === "other"
      ? customCollege
      : college
  );

  localStorage.setItem(
    "role",
    role
  );

  navigate("/");

} else {

  setError(res.data.message);

}
    } catch {
      setError("Registration failed");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <img src={logo} alt="CampusEventHub" />
      </div>

      <div className="login-right">
        <div className="login-card">

          <h2 className="text-center mb-4 fw-bold">
            CampusEventHub
          </h2>

          <p className="welcome-text text-center mb-4">
            Create Your Account
          </p>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              className="form-control custom-input mb-3"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <div className="position-relative mb-3">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control custom-input"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <span
                className="password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>

            <div className="position-relative mb-3">
              <input
                type={showConfirm ? "text" : "password"}
                className="form-control custom-input"
                placeholder="Confirm Password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />

              <span
                className="password-toggle"
                onClick={() =>
                  setShowConfirm(!showConfirm)
                }
              >
                {showConfirm ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </span>
            </div>
            <div className="mb-4">

<select
className="form-select custom-input"
value={college}
onChange={(e)=>
setCollege(e.target.value)
}
required
>

<option value="">
Select College
</option>

<option value="ANITS">
ANITS
</option>

<option value="GVPCE">
GVPCE
</option>

<option value="Raghu Engineering College">
Raghu Engineering College
</option>

<option value="Vignan">
Vignan
</option>

<option value="Gayatri Vidya Parishad">
Gayatri Vidya Parishad
</option>

<option value="Avanthi Institute">
Avanthi Institute
</option>

<option value="other">
Other College
</option>
</select>
{
college === "other" && (

<input
type="text"
className="form-control custom-input other-college-input"
placeholder="Enter College Name"
value={customCollege}
onChange={(e)=>
setCustomCollege(
e.target.value
)
}
required
/>

)
}
</div>

            <div className="role-select-wrapper mb-4">
              <select
                className="form-select custom-input role-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
               <option value="user">
User
</option>

<option value="admin">
Admin
</option>
              </select>

              <FaChevronDown className="role-arrow" />
            </div>

            <button className="btn btn-danger w-100 login-btn">
              Sign Up
            </button>

          </form>

          <div className="text-center mt-4 text-light">
            Already have an account?{" "}
            <Link to="/" className="signup-link">
              Login
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SignUp;