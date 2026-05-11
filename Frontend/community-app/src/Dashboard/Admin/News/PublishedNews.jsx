import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { EyeFill, HeartFill, PersonFill } from "react-bootstrap-icons";
import "react-toastify/dist/ReactToastify.css";
import "./AllNews.css";

function PublishedNews() {
    const [news, setNews] = useState([]);
    const token = localStorage.getItem("token");

    const fetchNews = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/news/admin/publish",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setNews(data.news);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch");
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
                    <h3 className="fw-bold dashboard-title">News Management</h3>
                    <span className="badge total-badge">
                        {news.length} Published
                    </span>
                </div>

                {news.length === 0 ? (
                    <div className="empty-state text-center py-5">
                        <h5>No News Available</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {news.map((item) => (
                            <div className="col-12 col-md-6 col-lg-4" key={item._id}>
                                <div className="card news-card h-100 shadow-sm">

                                    {item.image && (
                                        <img
                                            src={`http://localhost:5000/uploads/${item.image}`}
                                            alt="cover"
                                            className="card-img-top news-image"
                                        />
                                    )}

                                    <div className="card-body d-flex flex-column">

                                        <div className="mb-2">
                                            <h5 className="fw-bold news-title">
                                                {item.title}
                                            </h5>
                                            <span className="category-badge">
                                                {item.category}
                                            </span>
                                        </div>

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
                                                    {item.status === "published" ? (
                                                        <span className="status published">Published</span>
                                                    ) : (
                                                        <span className="status draft">Draft</span>
                                                    )}
                                                </span>
                                            </div>

                                            <div className="d-flex justify-content-between small text-muted mb-3">
                                                <span>
                                                    <EyeFill className="me-1" />
                                                    {item.views} Views
                                                </span>
                                                <span>
                                                    <HeartFill className="me-1 text-danger" />
                                                    {item.likes?.length || 0} Likes
                                                </span>
                                            </div>

                                            <div className="d-flex gap-2">
                                                <button className="btn btn-success btn-sm w-100 rounded-pill">
                                                    Publish
                                                </button>
                                                <button className="btn btn-outline-warning btn-sm w-100 rounded-pill">
                                                    Draft
                                                </button>
                                                <button className="btn btn-outline-danger btn-sm w-100 rounded-pill">
                                                    Archive
                                                </button>
                                            </div>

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

export default PublishedNews;