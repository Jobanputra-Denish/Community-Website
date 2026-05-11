import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { GeoAlt, Telephone } from 'react-bootstrap-icons'
import "react-toastify/dist/ReactToastify.css";
import "./PendingDirectory.css";

function PendingDirectory() {
    const [directories, setDirectories] = useState([]);
    const token = localStorage.getItem("token");

    const fetchPending = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/auth/admin/pending",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setDirectories(data.directories);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch");
        }
    };

    useEffect(() => {
        fetchPending();
    }, []);

    const handleApprove = async (id) => {
        try {
            await axios.put(
                `http://localhost:5000/api/auth/admin/${id}/approve`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Approved Successfully");
            fetchPending();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to approve");
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.put(
                `http://localhost:5000/api/auth/admin/${id}/reject`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success("Rejected Successfully");
            fetchPending();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to reject");
        }
    };
    const handleToggleVisibility = async (id) => {
        try {
            const { data } = await axios.put(
                `http://localhost:5000/api/auth/admin/${id}/toggle-visibility`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success(
                data.isHidden
                    ? "Hide Successfully"
                    : "Unhide Successfully");
            fetchPending();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to Hide");
        }
    };

    return (
        <div className="directory-wrapper py-4">
            <div className="container">

                <ToastContainer position="top-right" autoClose={2000} />

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold">Pending Business Directories</h3>
                    <span className="badge bg-dark stats-badge">
                        {directories.length} Requests
                    </span>
                </div>

                {directories.length === 0 ? (
                    <div className="text-center py-5">
                        <h5 className="text-muted">No Pending Requests</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {directories.map((dir) => (
                            <div className="col-12 col-md-6 col-lg-4" key={dir._id}>
                                <div className="card directory-card h-100 shadow-sm border-0">

                                    {dir.coverImage && (
                                        <img
                                            src={`http://localhost:5000/uploads/${dir.coverImage}`}
                                            alt="cover"
                                            className="card-img-top"
                                            style={{ height: "180px", objectFit: "cover" }}
                                        />
                                    )}

                                    <div className="card-body">

                                        <div className="d-flex align-items-center mb-3">
                                            {dir.logo && (
                                                <img
                                                    src={`http://localhost:5000/uploads/${dir.logo}`}
                                                    alt="logo"
                                                    className="rounded-circle border me-3"
                                                    width="60"
                                                    height="60"
                                                    style={{ objectFit: "cover" }}
                                                />
                                            )}

                                            <div>
                                                <h5 className="mb-0 fw-semibold">
                                                    {dir.businessName}
                                                </h5>
                                                <small className="text-muted">
                                                    {dir.category}
                                                </small>
                                            </div>
                                        </div>

                                        <p className="description-text">
                                            {dir.description?.slice(0, 90)}...
                                        </p>

                                        <div className="small text-muted mb-2">
                                          <GeoAlt />   {dir.city}
                                        </div>

                                        <div className="small text-muted mb-2">
                                            <Telephone />  {dir.phone}
                                        </div>

                                        <div className="small text-muted mb-3">
                                            {dir.address}
                                        </div>

                                        {dir.website && (
                                            <a
                                                href={dir.website.startsWith("http://") || dir.website.startsWith("https://")
                                                    ? dir.website
                                                    : `https://${dir.website}`
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="btn btn-light btn-sm w-100 mb-3 border"
                                            >
                                                Visit Website
                                            </a>
                                        )}

                                        <div className="d-flex gap-2">
                                            <button
                                                className="btn btn-success btn-sm rounded-pill w-100"
                                                onClick={() => handleApprove(dir._id)}
                                            >
                                                Approve
                                            </button>

                                            <button
                                                className="btn btn-outline-danger btn-sm rounded-pill w-100"
                                                onClick={() => handleReject(dir._id)}
                                            >
                                                Reject
                                            </button>
                                            <button
                                                className={`btn ${dir.isHidden ? "btn-info" : "btn-warning"} btn-sm rounded-pill w-100`}
                                                onClick={() => handleToggleVisibility(dir._id)}
                                            >
                                                {dir.isHidden ? "Unhide" : "Hide"}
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

export default PendingDirectory;