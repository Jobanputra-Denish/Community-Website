import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
  Building,
  BriefcaseFill,
  Newspaper,
  MegaphoneFill,
  PeopleFill,
  CalendarEvent
} from "react-bootstrap-icons";

function Service() {
    return (
        <>


            <div className="py-5 bg-light">
                <Container>

                    <div className="text-center mb-5">
                        <h2 className="fw-bold">Our Services</h2>
                        <p className="text-muted">
                           Everything you need to connect and grow in one place.
                        </p>
                    </div>

                    <Row className="g-4">
                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <  Building size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                   Business Directory
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Find local businesses, services, and professionals easily.
                                </Card.Text>
                            </Card>
                        </Col>

                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <BriefcaseFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                   Job Portal
                                </Card.Title>
                                <Card.Text className="text-muted">
                                   Browse job opportunities and post job listings in the community.
                                </Card.Text>
                            </Card>
                        </Col>

                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <Newspaper size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                    Community News
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Stay updated with the latest news, announcements, and events.
                                </Card.Text>
                            </Card>
                        </Col>

                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <MegaphoneFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                   Business Promotions
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Promote your business, offers, and events to reach more people.
                                </Card.Text>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <PeopleFill size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                  Member Networking
                                </Card.Title>
                                <Card.Text className="text-muted">
                                    Connect, share, and collaborate with community members.
                                </Card.Text>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="text-center h-100 shadow-sm border-0 p-4">
                                <div className="mb-3">
                                    <CalendarEvent size={40} className="text-black" />
                                </div>
                                <Card.Title className="fw-semibold">
                                   Event Listings
                                </Card.Title>
                                <Card.Text className="text-muted">
                                   Discover and share local events and activities.
                                </Card.Text>
                            </Card>
                        </Col>
                    </Row>

                    <div className="text-center mt-5">
                        <Button variant="dark" size="lg">
                            View all Services
                        </Button>
                    </div>
                </Container>
            </div>


        </>
    )
}

export default Service;