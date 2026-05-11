import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Button, Badge, Row, Col, Spinner } from "react-bootstrap";
import { GeoAlt, Telephone, Globe2, ArrowRightShort, Building } from "react-bootstrap-icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function BusinessCard() {
  const [directories, setDirectories] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchApproved = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/auth/admin/approved",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setDirectories(data.directories);
    } catch (error) {
      toast.error("Unable to load directories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApproved();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "400px" }}>
        <Spinner animation="grow" variant="primary" />
      </div>
    );
  }

  return (
    <div className="saas-container py-5">
      <ToastContainer position="bottom-right" />
      
      <Row className="g-5"> 
        {directories.map((dir) => (
          <Col xs={12} lg={6} key={dir._id}>
            <Card className="saas-card">
              <div className="card-image-section">
                <img
                  src={`http://localhost:5000/uploads/${dir.coverImage || "default.jpg"}`}
                  className="saas-cover"
                  alt="cover"
                />
                <div className="saas-overlay"></div>
                
                {dir.logo && (
                  <div className="saas-logo-container">
                    <img
                      src={`http://localhost:5000/uploads/${dir.logo}`}
                      alt="logo"
                    />
                  </div>
                )}
                
                <Badge className="saas-badge">
                  {dir.category}
                </Badge>
              </div>

              <Card.Body className="saas-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h3 className="saas-title">{dir.businessName}</h3>
                    <span className="saas-location">
                      <GeoAlt className="me-1" /> {dir.city}
                    </span>
                  </div>
                  <div className="saas-icon-box">
                    <Building size={20} />
                  </div>
                </div>

                <p className="saas-description">
                  {dir.description || "No description provided for this business directory."}
                </p>

                <div className="saas-info-grid">
                  <div className="info-pill">
                    <Telephone className="icon" /> {dir.phone}
                  </div>
                  {dir.website && (
                    <a href={dir.website} target="_blank" rel="noreferrer" className="info-pill link">
                      <Globe2 className="icon" /> Website
                    </a>
                  )}
                </div>

                <div className="saas-footer mt-auto">
                  <Button className="btn-saas-secondary">
                    View Profile
                  </Button>
                  <Button className="btn-saas-primary">
                    Get in Touch <ArrowRightShort size={24} />
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        .saas-container {
          font-family: 'Inter', sans-serif;
          max-width: 1140px;
          margin: 0 auto;
        }

        .saas-card {
          border: 1px solid rgba(226, 232, 240, 0.8);
          border-radius: 24px;
          background: #ffffff;
          overflow: hidden;
          height: 100%;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        .saas-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .card-image-section {
          position: relative;
          height: 200px;
        }

        .saas-cover {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .saas-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 23, 42, 0.4), transparent);
        }

        .saas-logo-container {
          position: absolute;
          bottom: -20px;
          left: 30px;
          width: 70px;
          height: 70px;
          background: white;
          border-radius: 18px;
          padding: 5px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          z-index: 2;
        }

        .saas-logo-container img {
          width: 100%;
          height: 100%;
          border-radius: 14px;
          object-fit: cover;
        }

        .saas-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(255, 255, 255, 0.9) !important;
          backdrop-filter: blur(4px);
          color: #6366f1 !important;
          font-weight: 600;
          padding: 8px 16px;
          border-radius: 12px;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .saas-body {
          padding: 40px 30px 30px 30px;
          display: flex;
          flex-direction: column;
        }

        .saas-title {
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          font-size: 1.5rem;
        }

        .saas-location {
          color: #64748b;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
        }

        .saas-icon-box {
          background: #f1f5f9;
          color: #6366f1;
          padding: 10px;
          border-radius: 12px;
        }

        .saas-description {
          color: #475569;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 20px 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 4.8em;
        }

        .saas-info-grid {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 25px;
        }

        .info-pill {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.85rem;
          color: #334155;
          display: flex;
          align-items: center;
        }

        .info-pill.link {
          text-decoration: none;
          color: #6366f1;
          font-weight: 500;
        }

        .info-pill .icon {
          margin-right: 8px;
        }

        .saas-footer {
          display: flex;
          gap: 15px;
        }

        .btn-saas-primary {
          flex: 2;
          background: #6366f1;
          border: none;
          border-radius: 14px;
          padding: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: 0.3s;
        }

        .btn-saas-primary:hover {
          background: #4f46e5;
          box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.4);
        }

        .btn-saas-secondary {
          flex: 1;
          background: white;
          border: 1px solid #e2e8f0;
          color: #0f172a;
          border-radius: 14px;
          font-weight: 600;
          transition: 0.3s;
        }

        .btn-saas-secondary:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
          color: #0f172a;
        }

        @media (max-width: 991px) {
          .saas-body { padding: 35px 20px 20px 20px; }
          .saas-card { margin-bottom: 10px; }
        }
      `}</style>
    </div>
  );
}

export default BusinessCard;