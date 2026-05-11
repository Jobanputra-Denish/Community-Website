import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "./PendingDirectory.css";
import { GeoAlt, Telephone } from 'react-bootstrap-icons'

function HiddenDirectory() {
    const [directories, setDirectories] = useState([]);
    const token = localStorage.getItem("token");

    const fetchHidden = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/auth/admin/hidden",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setDirectories(data.directories);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch");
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
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to Hide");
        }
    };


    useEffect(() => {
        fetchHidden();
    }, []);

    return (
        <div className="directory-wrapper py-4">
            <div className="container">
                <ToastContainer position="top-right" autoClose={2000} />

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold">Hidden Business Directories</h3>
                    <span className="badge bg-warning stats-badge">
                        {directories.length} Hidden
                    </span>
                </div>

                {directories.length === 0 ? (
                    <div className="text-center py-5">
                        <h5 className="text-muted">No Hidden Requests</h5>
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
                                            {dir.description}
                                        </p>

                                        <div className="small text-muted mb-2">
                                            <GeoAlt /> {dir.city}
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
                                                className="btn btn-light btn-sm w-100 border"
                                            >
                                                Visit Website
                                            </a>
                                        )}
                                        <div className="d-flex mt-2">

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

export default HiddenDirectory;