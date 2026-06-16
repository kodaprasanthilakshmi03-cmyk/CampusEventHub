import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash, FaChevronDown } from "react-icons/fa";
import "./Login.css";
import logo from "./assets/auth.png";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const [role, setRole] = useState("user");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost/ticketshow/api.php?action=login",
        {
          email,
          password,
          role,
        }
      );

      if (res.data.success) {

  localStorage.setItem(
    "userEmail",
    res.data.user.email
  );

  localStorage.setItem(
    "college",
    res.data.user.college
  );

  localStorage.setItem(
    "role",
    res.data.user.role
  );

  role === "admin"
    ? navigate("/adminhome")
    : navigate("/userhome");

}
      else {
        setError(res.data.message);
      }
    } catch {
      setError("Login failed");
    }
  };

  return (
  <div className="login-wrapper">
    <div className="login-left">
      <img src={logo} alt="Cinema" />
    </div>

    <div className="login-right">
      <div className="login-card">

        <h2 className="text-center mb-4 text-danger fw-bold">
          CampusEventHub
        </h2>

        <p className="welcome-text text-center mb-4">
  Welcome Back
</p>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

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
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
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
            Login
          </button>

        </form>

        <div className="text-center mt-4 text-light">
          Don't have an account?{" "}
          <Link to="/signup" className="signup-link">
            Sign Up
          </Link>
        </div>

      </div>
    </div>
  </div>
);
}

export default Login;