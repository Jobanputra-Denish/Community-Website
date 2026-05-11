import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Spinner, Row, Col, Badge, Button, Modal } from "react-bootstrap";
import { GeoAlt, Telephone, CalendarEvent, Envelope, Building, InfoCircle, XCircle } from "react-bootstrap-icons";
import { ToastContainer, toast } from "react-toastify";
import "./EventCard.css";

function EventCard() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const token = localStorage.getItem("token");

    const fetchApproved = async () => {
        try {
            const { data } = await axios.get(
                "http://localhost:5000/api/event/admin/upcoming",
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setEvents(data.events);
        } catch (error) {
            toast.error("Unable to load Events");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchApproved(); }, []);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', { 
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
        });
    };

    if (loading) return (
        <div className="loader-container"><Spinner animation="border" variant="primary" /></div>
    );

    return (
        <div className="event-dashboard-wrapper py-5">
            <ToastContainer position="bottom-right" theme="dark" />
            <div className="container">
                <header className="text-center mb-5">
                    <h2 className="display-4 fw-bold ">Upcoming Experiences</h2>
                    <p className="lead text-secondary">Discover what's happening in your city</p>
                </header>

                <Row className="g-4">
                    {events.map((item) => (
                        <Col xs={12} md={6} lg={4} key={item._id}>
                            <Card className="modern-event-card">
                                <div className="img-container">
                                    <img 
                                        src={`http://localhost:5000/uploads/${item.eventImage || "default.jpg"}`} 
                                        alt={item.title} 
                                    />
                                    <div className="img-overlay">
                                        <Badge bg="light" text="dark" className="category-pill">{item.category}</Badge>
                                    </div>
                                </div>
                                <Card.Body className="p-4">
                                    <div className="d-flex align-items-center gap-2 mb-2 text-primary small fw-bold">
                                        <CalendarEvent /> {new Date(item.eventDate).toLocaleDateString()}
                                    </div>
                                    <h4 className="fw-bold mb-3 text-truncate-3">{item.title}</h4>
                                    <div className="location-box mb-4">
                                        <GeoAlt className="text-danger me-2" />
                                        <span>{item.city}</span>
                                    </div>
                                    <Button 
                                        variant="primary" 
                                        className="w-100 rounded-pill action-btn"
                                        onClick={() => setSelectedEvent(item)}
                                    >
                                        View Full Details <InfoCircle className="ms-2" />
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <Modal 
                    show={!!selectedEvent} 
                    onHide={() => setSelectedEvent(null)}
                    centered 
                    size="lg"
                    contentClassName="glass-modal"
                >
                    {selectedEvent && (
                        <>
                            <Modal.Header className="border-0 pb-0">
                                <Button variant="link" className="ms-auto text-dark" onClick={() => setSelectedEvent(null)}>
                                    <XCircle size={25} />
                                </Button>
                            </Modal.Header>
                            <Modal.Body className="px-4 pb-5">
                                <Row className="g-4">
                                    <Col md={5}>
                                        <img 
                                            src={`http://localhost:5000/uploads/${selectedEvent.eventImage || "default.jpg"}`} 
                                            className="img-fluid rounded-4 shadow-sm"
                                            alt="event"
                                        />
                                    </Col>
                                    <Col md={7}>
                                        <Badge bg="primary" className="mb-2 px-3 py-2">{selectedEvent.category}</Badge>
                                        <h2 className="fw-bold">{selectedEvent.title}</h2>
                                        <p className="text-muted mb-4">{selectedEvent.description}</p>
                                        
                                        <div className="detail-info-grid">
                                            <div className="info-item">
                                                <CalendarEvent className="text-primary" />
                                                <div><strong>Date:</strong> {formatDate(selectedEvent.eventDate)}</div>
                                            </div>
                                            <div className="info-item">
                                                <GeoAlt className="text-danger" />
                                                <div><strong>Location:</strong> {selectedEvent.city}</div>
                                            </div>
                                            <div className="info-item">
                                                <Building className="text-info" />
                                                <div><strong>Address:</strong> {selectedEvent.address}</div>
                                            </div>
                                            <div className="info-item">
                                                <Telephone className="text-success" />
                                                <div><strong>Contact:</strong> {selectedEvent.contactPhone}</div>
                                            </div>
                                            <div className="info-item">
                                                <Envelope className="text-warning" />
                                                <div><strong>Email:</strong> {selectedEvent.contactEmail}</div>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </Modal.Body>
                        </>
                    )}
                </Modal>
            </div>
        </div>
    );
}

export default EventCard;