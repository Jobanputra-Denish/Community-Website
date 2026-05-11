import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { GeoAlt, Map, Mortarboard, Star } from "react-bootstrap-icons";
import "react-toastify/dist/ReactToastify.css";
import "./PendingJob.css";

function PendingJob() {
    const [jobs, setJobs] = useState([]);
    const token = localStorage.getItem("token");

    const fetchPendingJob = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/job/admin/pending",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setJobs(data.jobs);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch");
        }
    };

    useEffect(() => {
        fetchPendingJob();
    }, []);

    const handleApprove = async (id) => {
        try {
            await axios.put(
                `http://localhost:5000/api/job/admin/${id}/approve`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Approved Successfully");
            fetchPendingJob();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to approve");
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.put(
                `http://localhost:5000/api/job/admin/${id}/reject`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Rejected Successfully");
            fetchPendingJob();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to reject");
        }
    };

    // ✅ NEW EXPIRE FUNCTION
    const handleExpire = async (id) => {
        try {
            await axios.put(
                `http://localhost:5000/api/job/admin/${id}/expire`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Job Expired Successfully");
            fetchPendingJob();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to expire job");
        }
    };

    return (
        <div className="pending-wrapper py-5">
            <div className="container">

                <ToastContainer position="top-right" autoClose={2000} />

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold page-title">Pending Job Requests</h3>
                    <span className="badge request-badge">
                        {jobs.length} Requests
                    </span>
                </div>

                {jobs.length === 0 ? (
                    <div className="empty-state text-center py-5">
                        <h5>No Pending Requests</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {jobs.map((dir) => (
                            <div className="col-12 col-md-6 col-lg-4" key={dir._id}>
                                <div className="card job-card h-100">

                                    {dir.coverImage && (
                                        <img
                                            src={`http://localhost:5000/uploads/${dir.coverImage}`}
                                            alt="cover"
                                            className="card-img-top job-image"
                                        />
                                    )}

                                    <div className="card-body">

                                        <div className="mb-3">
                                            <h5 className="fw-bold company-name">
                                                {dir.companyName}
                                            </h5>
                                            <p className="job-title">
                                                {dir.jobTitle}
                                            </p>
                                            <span className="job-type-badge">
                                                {dir.jobType}
                                            </span>
                                        </div>

                                        <p className="description-text">
                                            {dir.description?.slice(0, 100)}...
                                        </p>

                                        <div className="info-text">
                                            <GeoAlt className="me-1" />
                                            {dir.city}
                                        </div>

                                        <div className="info-text">
                                            <Map className="me-1" />
                                            {dir.locationDetails}
                                        </div>

                                        <div className="info-text">
                                            <Mortarboard className="me-1" />
                                            {dir.education}
                                        </div>

                                        <div className="info-text">
                                            <Star className="me-1 text-warning" />
                                            {dir.skill}
                                        </div>

                                        <div className="info-text mb-3">
                                            Apply Before: {dir.appDead}
                                        </div>

                                        {/* ✅ ACTION BUTTONS */}
                                        <div className="d-flex gap-2 flex-wrap">
                                            <button
                                                className="btn approve-btn w-100"
                                                onClick={() => handleApprove(dir._id)}
                                            >
                                                Approve
                                            </button>

                                            <button
                                                className="btn reject-btn w-100"
                                                onClick={() => handleReject(dir._id)}
                                            >
                                                Reject
                                            </button>

                                            <button
                                                className="btn btn-warning w-100"
                                                onClick={() => handleExpire(dir._id)}
                                                disabled={dir.status === "expired"}
                                            >
                                                {dir.status === "expired"
                                                    ? "Already Expired"
                                                    : "Expire Job"}
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default PendingJob;