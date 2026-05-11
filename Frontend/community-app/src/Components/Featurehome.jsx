import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Clipboard, JournalText  , Newspaper , BriefcaseFill  } from "react-bootstrap-icons";
import { Link } from "react-router-dom";
function Featurehome() {
    return(
        <>
        
 <div className="py-5 bg-light">
      <Container>

        <div className="text-center mb-5">
          <h2 className="fw-bold">Explore Our Community Platform</h2>
          <p className="text-muted">
           Discover everything our platform offers to connect, share and grow together.
          </p>
        </div>

        <Row className="g-4">
          <Col md={6} lg={3}>
            <Card className="text-center h-100 shadow-sm border-0 p-4">
              <div className="mb-3">
                <Clipboard size={40} className="text-primary" />
              </div>
              <Card.Title className="fw-semibold">
                Community Directory
              </Card.Title>
              <Card.Text className="text-muted">
                Find and connect with trusted community members and organizations in one centralized directory.
              </Card.Text>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="text-center h-100 shadow-sm border-0 p-4">
              <div className="mb-3">
                <JournalText   size={40} className="text-danger" />
              </div>
              <Card.Title className="fw-semibold">
                Digital Magazines
              </Card.Title>
              <Card.Text className="text-muted">
                Access the latest community magazines, publications, and articles anytime from a single platform.
              </Card.Text>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="text-center h-100 shadow-sm border-0 p-4">
              <div className="mb-3">
                <Newspaper size={40} className="text-warning" />
              </div>
              <Card.Title className="fw-semibold">
               News & Achievements
              </Card.Title>
              <Card.Text className="text-muted">
                Stay updated with community news, events, success stories, and important announcements.
              </Card.Text>
            </Card>
          </Col>

          <Col md={6} lg={3}>
            <Card className="text-center h-100 shadow-sm border-0 p-4">
              <div className="mb-3">
                <BriefcaseFill  size={40} className="text-success" />
              </div>
              <Card.Title className="fw-semibold">
                Employment News
              </Card.Title>
              <Card.Text className="text-muted">
                Discover the latest job opportunities, career updates, and employment-related information.
              </Card.Text>
            </Card>
          </Col>
        </Row>

        <div className="text-center mt-5">
          <Link to="/service" className="btn btn-dark btn-lg px-4">
            View all features
          </Link>
        </div>
      </Container>
    </div>

        </>
    )
}

export default Featurehome;