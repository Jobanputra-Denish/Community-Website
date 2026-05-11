import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { GeoAlt, Telephone, Globe } from "react-bootstrap-icons";
import "react-toastify/dist/ReactToastify.css";

function PendingBusiness() {

    const [business, setBusiness] = useState([]);
    const token = localStorage.getItem("token");

    const fetchPendingBusiness = async () => {
        try {

            const { data } = await axios.get(
                "http://localhost:5000/api/business/pending",
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setBusiness(data.business);

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch");
        }
    };

    useEffect(() => {
        fetchPendingBusiness();
    }, []);


    const handleApprove = async (id) => {
        try {

            await axios.put(
                `http://localhost:5000/api/business/approve/${id}`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("Business Approved");
            fetchPendingBusiness();

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to approve");
        }
    };


    const handleReject = async (id) => {
        try {

            await axios.put(
                `http://localhost:5000/api/business/reject/${id}`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("Business Rejected");
            fetchPendingBusiness();

        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to reject");
        }
    };


    return (
        <div className="pending-wrapper py-5">

            <div className="container">

                <ToastContainer position="top-right" autoClose={2000} />

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h3 className="fw-bold page-title">
                        Pending Business Requests
                    </h3>

                    <span className="badge bg-warning text-dark">
                        {business.length} Requests
                    </span>

                </div>

                {business.length === 0 ? (

                    <div className="text-center py-5">
                        <h5>No Pending Requests</h5>
                    </div>

                ) : (

                    <div className="row g-4">

                        {business.map((item) => (

                            <div className="col-md-6 col-lg-4" key={item._id}>

                                <div className="card shadow-sm h-100">

                                    {item.logo && (

                                        <img
                                            src={`http://localhost:5000/uploads/${item.logo}`}
                                            alt="logo"
                                            className="card-img-top"
                                            style={{ height: "200px", objectFit: "cover" }}
                                        />

                                    )}

                                    <div className="card-body">

                                        <h5 className="fw-bold">
                                            {item.businessName}
                                        </h5>

                                        <span className="badge bg-primary mb-2">
                                            {item.category}
                                        </span>

                                        <p>
                                            {item.description?.slice(0, 100)}...
                                        </p>

                                        <div>
                                            <GeoAlt className="me-2" />
                                            {item.city}
                                        </div>

                                        <div>
                                            <Telephone className="me-2" />
                                            {item.phone}
                                        </div>

                                        {item.website && (
                                            <div>
                                                <Globe className="me-2" />
                                                {item.website}
                                            </div>
                                        )}

                                        <div className="d-flex gap-2 mt-3">

                                            <button
                                                className="btn btn-success w-100"
                                                onClick={() => handleApprove(item._id)}
                                            >
                                                Approve
                                            </button>

                                            <button
                                                className="btn btn-danger w-100"
                                                onClick={() => handleReject(item._id)}
                                            >
                                                Reject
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

export default PendingBusiness;