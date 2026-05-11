import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from "axios";

function Signmain() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password || !role) {
      alert("Please Fill all the Fields")
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/signin",
        { email, password, role }
      )
      console.log("LOGIN RESPONSE:", response.data);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", response.data.role);

      alert("Login Successful");
      if (response.data.role === "admin") {
        navigate("/dashboardadmin")
      }
      else{

        navigate("/dashboard");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  }


  return (
    <>
      <div className="container-fluid --bs-tertiary-color d-flex justify-content-center align-items-center" style={{ height: "100vh", backgroundColor: "var(--bs-tertiary-color)" }}>

        <div className="card p-4 shadow" style={{ width: "380px" }}>

          <h3 className="text-center mb-2">Sign in now</h3>
          <p className="text-center text-muted">
            Please sign in to continue our app
          </p>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="text"
              className="form-control"
              placeholder="Please enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="******"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
              Forget Password?
            </Link>
          </div>

          <button className="btn btn-dark w-100" onClick={handleLogin}> Sign in </button>


          <div className="text-center mt-3">
            <p className="mb-1">Don't have an account?</p>

            <Link to="/signup" className="text-decoration-none">
              Sign up
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}

export default Signmain;
