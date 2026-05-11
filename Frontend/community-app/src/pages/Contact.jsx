import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import {
  GeoAltFill,
  EnvelopeFill,
  TelephoneFill,
  ClockFill,
} from "react-bootstrap-icons";

function Contact() {
  return (
    <div className="py-5 bg-light">
      <Container>

        <div className="text-center mb-5">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-muted">
            We'd love to hear from you! Whether you have questions about jobs,
            business listings, or community updates — our team is ready to help.
          </p>
        </div>

        <Row className="g-4">
          {/* Contact Form */}
          <Col md={7}>
            <Card className="p-4 shadow-sm border-0">
              <Form>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control type="text" placeholder="Enter your name" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control type="email" placeholder="Enter your email" />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control type="text" placeholder="Enter your phone number" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Select>
                    <option>Select Subject</option>
                    <option>General Inquiry</option>
                    <option>Business Listing</option>
                    <option>Job Posting</option>
                    <option>Report Issue</option>
                    <option>Partnership</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Write your message here..."
                  />
                </Form.Group>

                <Button variant="dark" type="submit" className="w-100">
                  Submit
                </Button>
              </Form>
            </Card>
          </Col>

          <Col md={5}>
            <Card className="p-4 shadow-sm border-0 bg-dark text-white h-100">
              <h4 className="mb-4 text-center">Contact Information</h4>

              <p>
                <GeoAltFill className="me-2" />
                Rajkot, Gujarat, India
              </p>

              <p>
                <EnvelopeFill className="me-2" />
                support@communityconnect.com
              </p>

              <p>
                <TelephoneFill className="me-2" />
                +91 9484588600
              </p>

              <p>
                <ClockFill className="me-2" />
                Mon - Sat : 9:00 AM - 6:00 PM
              </p>

              <hr className="bg-white" />

              <p className="mb-0">
                We usually respond within 24 hours.
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
