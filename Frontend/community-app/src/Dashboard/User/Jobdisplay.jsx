import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card } from "react-bootstrap";
import { GeoAltFill, BriefcaseFill, MortarboardFill, CalendarEventFill } from "react-bootstrap-icons";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function JobCard() {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");

  const fetchApprovedJobs = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/job/admin/approve",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setJobs(data.jobs);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch jobs");
    }
  };

  useEffect(() => {
    fetchApprovedJobs();
  }, []);

  const formatApplyUrl = (url) => {
    if (!url) return "#";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `https://${url}`;
  };

  return (
    <div className="container py-4">
      <div className="row g-4">
        <ToastContainer position="top-right" autoClose={2000} />

        {jobs.length === 0 && (
          <div className="text-center py-5">
            <h5 className="text-muted">No Jobs Available</h5>
          </div>
        )}

        {jobs.map((job) => (
          <div className="col-12 col-md-6 col-lg-4" key={job._id}>
            <Card className="job-card border-0 h-100 shadow-sm">
              <div className="cover-wrapper">
                <Card.Img
                  src={`http://localhost:5000/uploads/${job.coverImage}`}
                  className="cover-img"
                />
                <div className="cover-overlay"></div>
                <span className="job-type-badge">{job.jobType}</span>
              </div>

              <Card.Body className="p-4 d-flex flex-column">
                <h5 className="fw-bold mb-1">{job.jobTitle}</h5>
                <small className="company-text mb-3 d-block">
                  {job.companyName}
                </small>

                <p className="text-muted mb-3 small flex-grow-1">
                  {job.description?.slice(0, 120)}...
                </p>

                <div className="info-item">
                  <GeoAltFill className="me-2 accent-color" />
                  {job.city} ({job.locationDetails})
                </div>

                <div className="info-item">
                  <MortarboardFill className="me-2 accent-color" />
                  {job.education}
                </div>

                <div className="info-item">
                  <BriefcaseFill className="me-2 accent-color" />
                  {job.skill}
                </div>

                <div className="info-item mb-4">
                  <CalendarEventFill className="me-2 accent-color" />
                  Apply Before: {job.appDead}
                </div>

                <a 
                  href={formatApplyUrl(job.applyurl)} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-apply w-100 text-center text-decoration-none py-2"
                >
                  Apply Now
                </a>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      <style>{`
        .job-card {
          border-radius: 20px;
          overflow: hidden;
          transition: 0.3s ease;
          background: #fff;
        }
        .job-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important;
        }
        .cover-img { width: 100%; height: 170px; object-fit: cover; }
        .cover-wrapper { position: relative; }
        .job-type-badge {
          position: absolute; top: 15px; right: 15px;
          background: #fff; color: #4285f4;
          padding: 5px 12px; border-radius: 20px;
          font-size: 13px; font-weight: 600;
        }
        .company-text { color: #4285f4; font-weight: 500; }
        .info-item { display: flex; align-items: center; color: #6c757d; margin-bottom: 8px; font-size: 0.9rem; }
        .accent-color { color: #4285f4; }
        .btn-apply {
          background: linear-gradient(135deg, #4285f4, #0acf97);
          border: none; color: white; font-weight: 600; border-radius: 30px;
        }
        .btn-apply:hover { opacity: 0.9; color: white; }
      `}</style>
    </div>
  );
}

export default JobCard;