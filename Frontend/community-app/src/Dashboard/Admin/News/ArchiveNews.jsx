import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { EyeFill, HeartFill, PersonFill, ArchiveFill } from "react-bootstrap-icons";
import "react-toastify/dist/ReactToastify.css";

function ArchiveNews() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(false);
    const [actionLoading, setActionLoading] = useState(null);
    const token = localStorage.getItem("token");

    const fetchNews = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(
                "http://localhost:5000/api/news/admin/archive",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setNews(data.news);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch");
        } finally {
            setLoading(false);
        }
    };

    const toggleArchive = async (id) => {
        const confirmAction = window.confirm(
            "Are you sure you want to change archive status?"
        );
        if (!confirmAction) return;

        try {
            setActionLoading(id);

            await axios.put(
                `http://localhost:5000/api/news/admin/${id}/unarchive`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success("Status Updated Successfully");
            fetchNews();
        } catch (error) {
            toast.error(error.response?.data?.message || "Action Failed");
        } finally {
            setActionLoading(null);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    return (
        <div className="news-wrapper py-5">
            <div className="container">
                <ToastContainer position="top-right" autoClose={2000} />

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="fw-bold dashboard-title">
                        Archived News
                    </h3>
                    <span className="badge bg-dark rounded-pill px-3 py-2">
                        {news.length} Items
                    </span>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border text-primary"></div>
                    </div>
                ) : news.length === 0 ? (
                    <div className="empty-state text-center py-5">
                        <h5 className="text-muted">No Archived News Found</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {news.map((item) => (
                            <div className="col-12 col-md-6 col-lg-4" key={item._id}>
                                <div className="card modern-card h-100 border-0">

                                    {item.image && (
                                        <div className="image-wrapper">
                                            <img
                                                src={`http://localhost:5000/uploads/${item.image}`}
                                                alt="cover"
                                                className="card-img-top news-image"
                                            />
                                            <span className="status-badge">
                                                Archived
                                            </span>
                                        </div>
                                    )}

                                    <div className="card-body d-flex flex-column">

                                        <h5 className="fw-bold news-title mb-2">
                                            {item.title}
                                        </h5>

                                        <p className="description-text">
                                            {item.description?.slice(0, 120)}...
                                        </p>

                                        <div className="stats-section mt-auto">

                                            <div className="d-flex justify-content-between small text-muted mb-2">
                                                <span>
                                                    <PersonFill className="me-1" />
                                                    {item.createdBy?.name || "Unknown"}
                                                </span>
                                                <span>
                                                    <EyeFill className="me-1" />
                                                    {item.views || 0}
                                                </span>
                                            </div>

                                            <div className="d-flex justify-content-between small text-muted mb-3">
                                                <span>
                                                    <HeartFill className="me-1 text-danger" />
                                                    {item.likes?.length || 0} Likes
                                                </span>
                                            </div>

                                            <button
                                                onClick={() => toggleArchive(item._id)}
                                                disabled={actionLoading === item._id}
                                                className="btn btn-gradient w-100 rounded-pill"
                                            >
                                                {actionLoading === item._id ? (
                                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                                ) : (
                                                    <ArchiveFill className="me-2" />
                                                )}
                                                Unarchive
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <style>
                {
                    `.news-wrapper {
  background: linear-gradient(135deg, #f8f9fa, #eef2f7);
  min-height: 100vh;
}

.dashboard-title {
  font-size: 26px;
  color: #2c3e50;
}

.modern-card {
  border-radius: 18px;
  overflow: hidden;
  transition: 0.4s ease;
  background: #ffffff;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06);
}

.modern-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.12);
}

.image-wrapper {
  position: relative;
}

.news-image {
  height: 220px;
  object-fit: cover;
  transition: 0.4s;
}

.modern-card:hover .news-image {
  transform: scale(1.05);
}

.status-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background: rgba(220, 53, 69, 0.9);
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.news-title {
  font-size: 18px;
  color: #34495e;
}

.description-text {
  font-size: 14px;
  color: #6c757d;
  min-height: 60px;
}

.btn-gradient {
  background: linear-gradient(45deg, #007bff, #00c6ff);
  color: white;
  border: none;
  transition: 0.3s ease;
}

.btn-gradient:hover {
  background: linear-gradient(45deg, #0056b3, #0099cc);
  transform: scale(1.03);
}

.empty-state {
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
}`
                }
            </style>
        </div>
    );
}

export default ArchiveNews;