import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Forgot() {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();

    const forgotpassword = async () => {
        if (!email) {
            alert("Please enter the Email")
            return;
        }
        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/forgot-password",
                { email }
            )
            localStorage.setItem("token", response.data.token);

            alert("Forgot Password Send to Email");
            navigate("/signin");

        } catch (error) {
            alert(error.response?.data?.message || "Error in forgot password")
        }
    }

    return (
        <>

            <div className="container-fluid --bs-tertiary-color d-flex justify-content-center align-items-center" style={{ height: "100vh", backgroundColor: "var(--bs-tertiary-color)" }}>

                <div className="card p-4 shadow" style={{ width: "380px" }}>

                    <h3 className="text-center mb-2">Forgot Password</h3>
                    <p className="text-center text-muted">
                        Enter your email account to reset <br /> your password
                    </p>

                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="hello@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <button className="btn btn-dark w-100" onClick={forgotpassword}>
                        Reset Password
                    </button>
                </div>
            </div>

        </>
    )
}

export default Forgot;