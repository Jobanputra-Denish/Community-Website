import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import {
    PeopleFill,
    BookFill,
    GraphUpArrow,
    BriefcaseFill,
} from "react-bootstrap-icons";

const Aboutmission = () => {
    return (
        <div className="py-5 bg-light">
            <Container>
                <Row className="align-items-center g-5">

                    <Col md={6}>
                        <h2 className="fw-bold mb-4 text-center">Our Mission</h2>
                        <p className="text-muted fs-5">
                            To create a trusted and user-friendly platform that connects
                            community members through directories, news, magazines, job
                            updates, and business promotions in one convenient place.
                        </p>
                    </Col>

                    <Col md={6}>
                        <Row className="g-4">

                            <Col sm={6}>
                                <Card className="border-0 shadow-sm h-100 text-center ">
                                    <Card.Body className="d-flex flex-column align-items-center justify-content-center p-3" >
                                        <PeopleFill size={32} className="text-black mb-2" />
                                        <h6 className="fw-semibold">Connect People</h6>
                                    </Card.Body>
                                </Card>
                            </Col>

                            <Col sm={6}>
                                <Card className="border-0 shadow-sm h-100 text-center">
                                    <Card.Body className="d-flex flex-column align-items-center justify-content-center p-3">
                                        <BookFill size={32} className="text-black mb-2" />
                                        <h6 className="fw-semibold">Share Knowledge</h6>
                                    </Card.Body>
                                </Card>
                            </Col>

                            <Col sm={6}>
                                <Card className="border-0 shadow-sm h-100 text-center">
                                    <Card.Body className="d-flex flex-column align-items-center justify-content-center p-3" >
                                        <GraphUpArrow size={32} className="text-black mb-2" />
                                        <h6 className="fw-semibold">Promote Growth</h6>
                                    </Card.Body>
                                </Card>
                            </Col>

                            <Col sm={6}>
                                <Card className="border-0 shadow-sm h-100 text-center ">
                                    <Card.Body className="d-flex flex-column align-items-center justify-content-center p-3" >
                                        <BriefcaseFill size={32} className="text-black mb-2" />
                                        <h6 className="fw-semibold">Build Opportunities</h6>

                                    </Card.Body>

                                </Card>
                            </Col>

                        </Row>
                    </Col>

                </Row>
            </Container>
        </div>
    );
};

export default Aboutmission;
