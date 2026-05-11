import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Nav,
  Navbar,
  Offcanvas,
  Button,
} from "react-bootstrap";

import {
  Link,
  useNavigate,
  useLocation,
  Outlet,
} from "react-router-dom";

import {
  List,
  Speedometer2,
  Person,
  Briefcase,
  Newspaper,
  Megaphone,
  CalendarEvent,
  Building,
  BoxArrowRight,
} from "react-bootstrap-icons";

function UserLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  const navItems = [
    {
      name: "Dashboard",
      path: "/dashboard/Dashboard",
      icon: <Speedometer2 />,
    },
    {
      name: "My Profile",
      path: "/dashboard/MyProfile",
      icon: <Person />,
    },
    {
      name: "Business Directory",
      path: "/dashboard/directory",
      icon: <Building />,
    },
    {
      name: "Job Portal",
      path: "/dashboard/job",
      icon: <Briefcase />,
    },
    {
      name: "Community News",
      path: "/dashboard/news",
      icon: <Newspaper />,
    },
    {
      name: "Business Promotion",
      path: "/dashboard/business",
      icon: <Megaphone />,
    },
    {
      name: "Event",
      path: "/dashboard/event",
      icon: <CalendarEvent />,
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <Navbar
        className="px-3 shadow-sm navbar-custom"
        variant="dark"
      >
        <Button
          variant="outline-light"
          className="me-3 border-0 menu-btn"
          onClick={handleShow}
        >
          <List size={22} />
        </Button>

        <Navbar.Brand className="fw-bold navbar-logo">
          Community Dashboard
        </Navbar.Brand>

        <Nav className="ms-auto d-none d-lg-flex align-items-center gap-3">

          <Nav.Link
            as={Link}
            to="/dashboard/MyProfile"
            className="text-white fw-semibold profile-link"
          >
            <Person className="me-1" />
            Profile
          </Nav.Link>

          <Button
            variant="light"
            size="sm"
            className="fw-semibold logout-btn"
            onClick={handleLogout}
          >
            <BoxArrowRight className="me-1" />
            Logout
          </Button>

        </Nav>
      </Navbar>

      {/* MAIN LAYOUT */}
      <Container fluid className="p-0 main-layout">

        <Row className="g-0">

          {/* DESKTOP SIDEBAR */}
          <Col
            lg={2}
            className="d-none d-lg-block sidebar text-light"
          >

            <h6 className="sidebar-title">
              MENU
            </h6>

            <Nav className="flex-column gap-2">

              {navItems.map((item, index) => (
                <Nav.Link
                  key={index}
                  as={Link}
                  to={item.path}
                  className={`sidebar-link d-flex align-items-center gap-3 ${
                    location.pathname === item.path
                      ? "active-link"
                      : ""
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Nav.Link>
              ))}

            </Nav>

          </Col>

          {/* CONTENT */}
          <Col lg={10} className="content-wrapper">

            <div className="content-scroll">

              <div className="content-card">
                <Outlet />
              </div>

            </div>

          </Col>

        </Row>

      </Container>

      {/* MOBILE SIDEBAR */}
      <Offcanvas
        show={show}
        onHide={handleClose}
        className="mobile-sidebar"
      >

        <Offcanvas.Header closeButton closeVariant="white">

          <Offcanvas.Title className="fw-bold">
            Community Menu
          </Offcanvas.Title>

        </Offcanvas.Header>

        <Offcanvas.Body>

          <Nav className="flex-column gap-2">

            {navItems.map((item, index) => (
              <Nav.Link
                key={index}
                as={Link}
                to={item.path}
                onClick={handleClose}
                className={`sidebar-link d-flex align-items-center gap-3 ${
                  location.pathname === item.path
                    ? "active-link"
                    : ""
                }`}
              >
                {item.icon}
                {item.name}
              </Nav.Link>
            ))}

            <hr className="text-secondary" />

            <Nav.Link
              as={Link}
              to="/dashboard/MyProfile"
              onClick={handleClose}
              className="d-flex align-items-center gap-3 text-light"
            >
              <Person />
              Profile
            </Nav.Link>

            <Nav.Link
              onClick={() => {
                handleClose();
                handleLogout();
              }}
              className="d-flex align-items-center gap-3 text-warning"
            >
              <BoxArrowRight />
              Logout
            </Nav.Link>

          </Nav>

        </Offcanvas.Body>

      </Offcanvas>

      {/* CUSTOM CSS */}
      <style>{`

        :root{
          --navbar-height:72px;
          --primary:#2563eb;
          --bg:#f4f7fb;
          --card:#ffffff;
        }

        body{
          background:var(--bg);
          overflow-x:hidden;
        }

        /* NAVBAR */
        .navbar-custom{
          min-height:var(--navbar-height);
          background:
            linear-gradient(
              135deg,
              #0f172a 0%,
              #1e3a8a 50%,
              #2563eb 100%
            );
          backdrop-filter:blur(10px);
          border-bottom:
            1px solid rgba(255,255,255,0.08);
          position:sticky;
          top:0;
          z-index:1050;
        }

        .navbar-logo{
          font-size:1.8rem;
          letter-spacing:0.5px;
        }

        .menu-btn{
          border-radius:12px;
          transition:0.3s ease;
        }

        .menu-btn:hover{
          background:rgba(255,255,255,0.1);
        }

        .logout-btn{
          border-radius:12px;
          padding:8px 18px;
        }

        /* MAIN */
        .main-layout{
          min-height:
            calc(100vh - var(--navbar-height));
          background:
            linear-gradient(
              to bottom right,
              #f8fafc,
              #eef2ff
            );
        }

        /* SIDEBAR */
        .sidebar{
          min-height:
            calc(100vh - var(--navbar-height));

          background:
            linear-gradient(
              180deg,
              #0f172a 0%,
              #111827 50%,
              #1e293b 100%
            );

          position:sticky;
          top:var(--navbar-height);

          padding:24px 16px;
          border-right:
            1px solid rgba(255,255,255,0.05);
        }

        .sidebar-title{
          color:#94a3b8;
          font-size:12px;
          font-weight:700;
          letter-spacing:1.5px;
          margin-bottom:24px;
          padding-left:12px;
        }

        .sidebar-link{
          color:#d1d5db !important;
          border-radius:16px;
          padding:14px 16px !important;
          transition:all 0.3s ease;
          font-weight:500;
          font-size:15px;
        }

        .sidebar-link svg{
          font-size:18px;
        }

        .sidebar-link:hover{
          background:
            rgba(37,99,235,0.15);

          color:white !important;

          transform:translateX(5px);
        }

        .active-link{
          background:
            linear-gradient(
              135deg,
              #2563eb,
              #3b82f6
            );

          color:white !important;

          box-shadow:
            0 10px 25px
            rgba(37,99,235,0.35);
        }

        /* CONTENT */
        .content-wrapper{
          padding:24px;
        }

        .content-scroll{
          min-height:100%;
        }

        .content-card{
          background:
            rgba(255,255,255,0.72);

          backdrop-filter:blur(10px);

          border:
            1px solid rgba(255,255,255,0.7);

          border-radius:28px;

          padding:24px;

          min-height:
            calc(100vh - 120px);

          box-shadow:
            0 10px 35px
            rgba(15,23,42,0.06);
        }

        /* MOBILE SIDEBAR */
        .mobile-sidebar{
          background:
            linear-gradient(
              180deg,
              #0f172a,
              #111827
            );

          color:white;
        }

        /* SCROLLBAR */
        ::-webkit-scrollbar{
          width:8px;
        }

        ::-webkit-scrollbar-thumb{
          background:#cbd5e1;
          border-radius:20px;
        }

        /* RESPONSIVE */
        @media (max-width:991px){

          .content-wrapper{
            padding:16px;
          }

          .content-card{
            border-radius:22px;
            min-height:auto;
            padding:18px;
          }

        }

        @media (max-width:576px){

          .navbar-logo{
            font-size:1.2rem;
          }

          .content-wrapper{
            padding:12px;
          }

          .content-card{
            border-radius:18px;
            padding:14px;
          }

          .sidebar-link{
            font-size:14px;
          }

        }

      `}</style>
    </>
  );
}

export default UserLayout;