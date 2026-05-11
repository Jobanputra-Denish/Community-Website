import React from "react";
import job from "../../assests/job.png";
import { useNavigate } from "react-router-dom";

function Job() {
  const navigate = useNavigate();

  return (
    <section
      className="py-5"
      style={{
        background: "#f8f9fc",
        minHeight: "100vh"
      }}
    >
      <div className="container">

        <div className="row align-items-center g-5">

          <div className="col-lg-6">

            <h1 className="fw-bold mb-3" style={{ fontSize: "2.8rem" }}>
              Discover Your <span className="text-primary">Dream Career</span>
            </h1>

            <p className="fs-5 text-muted mb-4">
              Explore thousands of opportunities from top companies. Connect with
              recruiters and grow your career with our modern job portal.
            </p>

            <div
              className="p-3 mb-4 bg-white"
              style={{
                borderRadius: "10px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
              }}
            >
              <div className="row g-2">

                <div className="col-md-5">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Job title or keyword"
                  />
                </div>

                <div className="col-md-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Location"
                  />
                </div>

                <div className="col-md-3 d-grid">
                  <button className="btn btn-primary fw-semibold">
                    Search
                  </button>
                </div>

              </div>
            </div>

            <div className="d-flex gap-3">

              <button
                className="btn btn-primary px-4 py-2"
                onClick={() => navigate("/dashboard/jobCard")}
              >
                Browse Jobs
              </button>

              <button
                className="btn btn-outline-primary px-4 py-2"
                onClick={() => navigate("/dashboard/jobform")}
              >
                Post a Job
              </button>

            </div>

            <div className="row text-center mt-5">

              <div className="col-4">
                <h3 className="fw-bold text-primary">500+</h3>
                <small className="text-muted">Active Jobs</small>
              </div>

              <div className="col-4">
                <h3 className="fw-bold text-primary">200+</h3>
                <small className="text-muted">Companies</small>
              </div>

              <div className="col-4">
                <h3 className="fw-bold text-primary">5K+</h3>
                <small className="text-muted">Users</small>
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="col-lg-6 text-center">

            <div
              className="bg-white p-4"
              style={{
                borderRadius: "15px",
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)"
              }}
            >
              <img
                src={job}
                alt="Job Portal"
                className="img-fluid"
                style={{ maxHeight: "420px" }}
              />
            </div>

          </div>

        </div>

        {/* FEATURES */}
        <div className="row mt-5 text-center g-4">

          {[
            {
              title: "Verified Employers",
              desc: "Connect with trusted companies and avoid fake job postings."
            },
            {
              title: "Easy Apply",
              desc: "Apply instantly with a simple one-click application system."
            },
            {
              title: "Real-Time Updates",
              desc: "Get the latest job notifications and updates instantly."
            }
          ].map((feature, index) => (

            <div key={index} className="col-md-4">

              <div
                className="bg-white p-4 h-100"
                style={{
                  borderRadius: "12px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
                }}
              >
                <h5 className="fw-bold text-primary">{feature.title}</h5>
                <p className="text-muted">{feature.desc}</p>
              </div>

            </div>

          ))}

        </div>
        <style>
          {`
  section {
  font-family: 'Inter', sans-serif;
}

.card-hover:hover {
  transform: translateY(-5px);
  transition: 0.3s;
}
  
  `}
        </style>
      </div>
    </section>
  );
}

export default Job;