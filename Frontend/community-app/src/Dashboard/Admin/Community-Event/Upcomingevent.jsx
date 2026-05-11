import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { GeoAlt, Telephone, CalendarEvent } from "react-bootstrap-icons";
import "react-toastify/dist/ReactToastify.css";
import "./AllEvents.css";

function UpcomingEvent() {

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem("token");

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(
                "http://localhost:5000/api/event/admin/upcoming",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setEvents(data.events);
        } catch (error) {
            toast.error("Failed to fetch events");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);


    const isUpcoming = (date) => {
        const eventDate = new Date(date);
        const today = new Date();

        eventDate.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);

        return eventDate >= today;
    };

    return (
        <div className="event-wrapper py-4">
            <div className="container">

                <ToastContainer position="top-right" autoClose={2000} />

                <h3 className="fw-bold mb-4">Admin Events Panel</h3>

                {loading ? (
                    <div className="text-center py-5">
                        <h5>Loading...</h5>
                    </div>
                ) : (
                    <div className="row g-4">
                        {events.map((event) => (
                            <div className="col-12 col-md-6 col-lg-6" key={event._id}>
                                <div className="card event-card h-100 shadow-sm border-0">

                                    <img
                                        src={`http://localhost:5000/uploads/${event.eventImage}`}
                                        alt="event"
                                        className="card-img-top"
                                        style={{ height: "200px", objectFit: "cover" }}
                                    />

                                    <div className="card-body">

                                        <div className="d-flex justify-content-between">
                                            <h5>{event.title}</h5>

                                            {isUpcoming(event.eventDate) && (
                                                <span className="badge bg-success">
                                                    Upcoming
                                                </span>
                                            )}
                                        </div>

                                        <small className="text-muted d-block mb-2">
                                            {event.category}
                                        </small>

                                        <p className="small text-muted">
                                            <CalendarEvent className="me-2" />
                                            {event.eventDate}
                                        </p>

                                        <p className="small text-muted">
                                            <GeoAlt className="me-2" />
                                            {event.city}
                                        </p>

                                        <p className="small text-muted">
                                            <Telephone className="me-2" />
                                            {event.contactPhone}
                                        </p>

                                        <p className="small text-muted">
                                            <GeoAlt className="me-2" /> {event.address}
                                        </p>
                                        <p className="text-muted">
                                            {event.description}
                                        </p>

                                        <div className="mb-2">
                                            <span className={`badge ${event.status === "approved"
                                                    ? "bg-success"
                                                    : event.status === "rejected"
                                                        ? "bg-danger"
                                                        : "bg-warning"
                                                }`}>
                                                {event.status}
                                            </span>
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

export default UpcomingEvent;