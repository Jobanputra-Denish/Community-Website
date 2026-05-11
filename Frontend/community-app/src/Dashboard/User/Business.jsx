import React from "react";
import { useNavigate } from "react-router-dom";
import business from "../../assests/business.jpg";
import { CheckCircle, Rocket, BarChart, ShieldCheck } from "react-bootstrap-icons";

function Promotion() {
  const navigate = useNavigate();

  return (
    <section
      className="py-5"
      style={{
        background:
          "linear-gradient(135deg,#f5f7fa 0%, #e4ecfb 50%, #f8f9fa 100%)",
      }}
    >
      <div className="container">

        <div className="row align-items-center g-5">

          <div className="col-lg-6 text-center">

            <div
              className="p-3"
              style={{
                borderRadius: "20px",
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
              }}
            >
              <img
                src={business}
                alt="Business Growth"
                className="img-fluid rounded-4"
                style={{
                  maxHeight: "420px",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>

          </div>

  
          <div className="col-lg-6">

            <span className="badge bg-primary-subtle text-primary px-3 py-2 mb-3">
              BOOST YOUR VISIBILITY 
            </span>

            <h1 className="fw-bold mb-3" style={{ fontSize: "2.8rem" }}>
              Scale Your{" "}
              <span
                style={{
                  background: "linear-gradient(90deg,#2563eb,#4f46e5)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Business Reach
              </span>
            </h1>

            <p className="text-muted fs-5 mb-4">
              Stop waiting for customers to find you. Join our verified
              directory and promote your services to thousands of active
              community members.
            </p>

            <div className="row g-3 mb-4">

              <div className="col-md-12">
                <div className="d-flex p-3 rounded-4 shadow-sm bg-white feature-card">
                  <ShieldCheck size={28} className="text-primary me-3" />
                  <div>
                    <h6 className="mb-1 fw-bold">Verified Listings</h6>
                    <small className="text-muted">
                      Build trust with a verified badge for your business.
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="d-flex p-3 rounded-4 shadow-sm bg-white feature-card">
                  <Rocket size={28} className="text-success me-3" />
                  <div>
                    <h6 className="mb-1 fw-bold">Instant Promotion</h6>
                    <small className="text-muted">
                      Launch your promotion campaign in less than 2 minutes.
                    </small>
                  </div>
                </div>
              </div>

              <div className="col-md-12">
                <div className="d-flex p-3 rounded-4 shadow-sm bg-white feature-card">
                  <BarChart size={28} className="text-warning me-3" />
                  <div>
                    <h6 className="mb-1 fw-bold">Growth Analytics</h6>
                    <small className="text-muted">
                      Track views, engagement and performance.
                    </small>
                  </div>
                </div>
              </div>

            </div>

            <div className="d-flex flex-wrap gap-3">

              <button
                className="btn btn-primary btn-lg px-4 shadow"
                style={{
                  borderRadius: "12px",
                }}
                onClick={() => navigate("/dashboard/businessform")}
              >
                Promote Your Business
              </button>

              <button
                className="btn btn-outline-dark btn-lg px-4"
                style={{
                  borderRadius: "12px",
                }}
                onClick={() => navigate("/dashboard/directory")}
              >
                Browse Directory
              </button>

            </div>
          </div>

        </div>
      </div>

      <style>{`
        .feature-card{
          transition: all 0.3s ease;
          cursor:pointer;
        }

        .feature-card:hover{
          transform: translateY(-5px);
          box-shadow:0 15px 35px rgba(0,0,0,0.1);
        }

        @media (max-width:768px){
          h1{
            font-size:2rem !important;
          }
        }
      `}</style>

    </section>
  );
}

export default Promotion;