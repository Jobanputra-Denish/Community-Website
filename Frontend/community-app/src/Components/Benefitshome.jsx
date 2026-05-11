import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { ShieldCheck , PatchCheckFill , Laptop, Headset   } from "react-bootstrap-icons";

const Benefitshome = () => {
  const features = [
    { icon: <ShieldCheck  size={36} />, title: "Trusted Platform", text:"A secure and reliable platform built to connect community members safely and effectively." },
    { icon: <PatchCheckFill  size={36} />, title: "Verified Information", text:"All news, jobs, and updates are carefully reviewed to ensure accurate and authentic information." },
    { icon: <Laptop size={36} />, title: "Easy to Use", text:"Simple and user-friendly interface designed for people of all age groups." },
    { icon: <Headset   size={36} />, title: "Community Support", text:"A helpful and supportive community environment where everyone can connect and grow together." },
  ];

  return (
    <div className="bg-light py-5 border-bottom border-secondary">
      <Container>
        <Row className="g-4">
          {features.map((feature, index) => (
            <Col md={6} lg={3} key={index}>
              <Card
                className="text-center bg-white text-black h-100 border-0 shadow-lg"
                style={{
                  transition: "all 0.3s ease",
                  borderRadius: "12px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 0 20px rgba(255,255,255,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >
                <Card.Body className="py-4">
                  <div className="mb-3 text-black">{feature.icon}</div>
                  <Card.Title className="fs-6 fw-semibold">
                    {feature.title}
                  </Card.Title>
                  <Card.Text className="text-muted fs-5 mb-4" >
                    {feature.text}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Benefitshome;
