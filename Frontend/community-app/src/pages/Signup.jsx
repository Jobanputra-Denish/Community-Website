import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from 'axios';

function Signup() {
  const [firstname, setFirstname] = useState("");
  const [middlename, setMiddlename] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!firstname || !middlename || !lastname || !email || !password || !confirmPassword || !role) {
      alert("Please fill all the Fields");
      return;
    }

    if (password.trim() !== confirmPassword.trim()) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          firstName: firstname,
          middleName: middlename,
          lastName: lastname,
          email,
          password,
          confirmPassword,
          role
        });

      localStorage.setItem("token", response.data.token);
      alert("Signup Successfully");
      navigate("/signin");

    } catch (error) {
      alert(error.response?.data?.message || "Signup Failed");
    }
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center py-5"
      style={{ minHeight: "100vh", backgroundColor: "var(--bs-tertiary-color)" }}
    >
      <div className="card p-4 shadow w-100" style={{ maxWidth: "700px" }}>
        <h3 className="text-center mb-2">Sign Up Now</h3>
        <p className="text-center text-muted">
          Please fill the details and create your account
        </p>

        <div className="row">
          <div className="col-12 col-md-12 mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="First Name*"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>

          <div className="col-12 col-md-12 mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Middle Name"
              value={middlename}
              onChange={(e) => setMiddlename(e.target.value)}
            />
          </div>

          <div className="col-12 col-md-12 mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Last Name*"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email*"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Password*"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <input
            type="password"
            className="form-control"
            placeholder="Confirm Password*"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
         <div className="mb-2">
            <label className="form-label fw-semibold">Role</label>
            <select
              className="form-select rounded-3"
              value={role}
            onChange={(e) => setRole(e.target.value)}
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
              </select>
          </div>

        <div className="text-end mb-3">
          <Link to="/forgot" className="text-decoration-none">
            Forgot Password?
          </Link>
        </div>

        <button className="btn btn-dark w-100" onClick={handleSignup}>
          Sign Up
        </button>

        <div className="text-center mt-3">
          <p className="mb-1">Already have an account?</p>

          <Link to="/signin" className="text-decoration-none">
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
