import React, { useEffect, useState } from 'react';
import { toast ,ToastContainer  } from 'react-toastify';
import axios from 'axios';
import './ApprovedDirectory.css'
import { GeoAlt, Telephone } from 'react-bootstrap-icons'


function RejectedDirectory(){

    const[directories , setDirectories] = useState("");
    const token = localStorage.getItem("token");
    
    const fetchReject = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/auth/admin/rejected",
                {
                    headers :{
                        Authorization : `Bearer ${token}`
                    },
                }
            );

            setDirectories(data.directories);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch")
        }
    }

    useEffect(()=>{
        fetchReject();
    },[]);

    return (
    <div className="directory-wrapper py-4">
            <div className="container">
                <ToastContainer position="top-right" autoClose={2000} />

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold">Rejected Business Directories</h3>
                    <span className="badge bg-danger stats-badge">
                        {directories.length} Rejected
                    </span>
                </div>

                {directories.length === 0 ? (
                    <div className="text-center py-5">
                        <h5 className="text-muted">No Rejected Requests</h5>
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

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default RejectedDirectory;