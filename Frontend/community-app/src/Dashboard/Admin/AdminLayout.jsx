import React, { useState } from "react";
import "./AdminLayout.css";
import { Container, Row, Col, Nav, Navbar, Offcanvas, Button, Collapse, } from "react-bootstrap";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { List, Speedometer2, People, Building, Briefcase, Newspaper, CalendarEvent, Gear, BoxArrowRight, ChevronDown, } from "react-bootstrap-icons";

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [show, setShow] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  const toggleMenu = (index) => {
    setOpenMenu(openMenu === index ? null : index);
  };

  const menuItems = [
    {
      title: "Dashboard",
      icon: <Speedometer2 size={18} />,
      subItems: [
        { name: "Total Users", path: "/dashboardadmin/All-user" },
        { name: "Total Directories", path: "/dashboardadmin/Approve-directory" },
        { name: "Pending Directories", path: "/dashboardadmin/Pending-directory" },
        { name: "Total Jobs", path: "/dashboardadmin/Total-job" },
        { name: "Pending Jobs", path: "/dashboardadmin/Pending-job" },
        { name: "Total News", path: "/dashboardadmin/All-news" },
        { name: "Total Events", path: "/dashboardadmin/All-event" },
      ],
    },
    {
      title: "User Management",
      icon: <People size={18} />,
      subItems: [
        { name: "All Users", path: "/dashboardadmin/All-user" },
        { name: "Active Users", path: "/admin/users/active" },
        { name: "Admin Users", path: "/admin/users/admin" },
        { name: "Blocked Users", path: "/admin/users/blocked" },
      ],
    },
    {
      title: "Business Directory",
      icon: <Building size={18} />,
      subItems: [
        { name: "Approved Directories", path: "/dashboardadmin/Approve-directory" },
        { name: "Pending Directories", path: "/dashboardadmin/Pending-directory" },
        { name: "Rejected Directories", path: "/dashboardadmin/Reject-directory" },
        { name: "Hidden Directories", path: "/dashboardadmin/Hidden-directory" },
      ],
    },
    {
      title: "Jobs",
      icon: <Briefcase size={18} />,
      subItems: [
        { name: "Approved Jobs", path: "/dashboardadmin/Approve-job" },
        { name: "Pending Jobs", path: "/dashboardadmin/Pending-job" },
        { name: "Rejected Jobs", path: "/dashboardadmin/Reject-job" },
        { name: "Expired Jobs", path: "/dashboardadmin/expire-job" },
      ],
    },
    {
      title: "News",
      icon: <Newspaper size={18} />,
      subItems: [{ name: "All News", path: "/dashboardadmin/All-news" },
      { name: "Draft News", path: "/dashboardadmin/Draft-news" },
      { name: "Published News", path: "/dashboardadmin/Publish-news" },
      { name: "Archived News", path: "/dashboardadmin/Archive-news" },
      { name: "Add News", path: "/dashboardadmin/Add-news" },
    ],
    },
    {
      title: "Events",
      icon: <CalendarEvent size={18} />,
      subItems: [{ name: "All Events", path: "/dashboardadmin/All-event" },
      { name: "Add Event", path: "/dashboardadmin/Add-event" },
      { name: "Upcoming Events", path: "/dashboardadmin/Upcoming-event" },
      { name: "Past Events", path: "/dashboardadmin/Past-event" },],
    },
    {
      title: "Business Promotion",
      icon: <CalendarEvent size={18} />,
      subItems: [{ name: "All Business Request", path: "/dashboardadmin/Pending-Business" },
      { name: "Normal Plan Business", path: "/dashboardadmin/Add-event" },
      { name: "Intermediate Plan Business", path: "/dashboardadmin/Upcoming-event" },
      { name: "Premium Plan Business", path: "/dashboardadmin/Past-event" },],
    },
    {
      title: "Settings",
      icon: <Gear size={18} />,
      subItems: [
        { name: "Categories", path: "/admin/settings/category" },
        { name: "Cities", path: "/admin/settings/city" },
      ],
    },
  ];

  const SidebarContent = () => (
    <div className="p-3 text-light">

      <Nav className="flex-column gap-1">

        {menuItems.map((item, index) => (
          <div key={index}>

            {item.path ? (
              <Nav.Link
                as={Link}
                to={item.path}
                className={`d-flex align-items-center gap-2 px-3 py-2 rounded-3 
                ${location.pathname === item.path
                    ? "bg-primary text-white fw-semibold shadow-sm"
                    : "text-light opacity-75"
                  }`}
              >
                {item.icon}
                {item.title}
              </Nav.Link>
            ) : (
              <>
                <div
                  onClick={() => toggleMenu(index)}
                  className="d-flex justify-content-between align-items-center 
                  px-3 py-2 rounded-3 text-light opacity-75 
                  hover-effect"
                  style={{ cursor: "pointer" }}
                >
                  <div className="d-flex align-items-center gap-2">
                    {item.icon}
                    {item.title}
                  </div>

                  <ChevronDown
                    className={`transition ${openMenu === index ? "rotate-icon" : ""
                      }`}
                  />
                </div>

                <Collapse in={openMenu === index}>
                  <div className="submenu-wrapper mt-2 ms-3 ps-3">

                    {item.subItems.map((sub, i) => {
                      const isActive = location.pathname === sub.path;

                      return (
                        <Nav.Link
                          key={i}
                          as={Link}
                          to={sub.path}
                          className={`submenu-link d-flex align-items-center px-3 py-2 mb-1 rounded-3
            ${isActive ? "submenu-active" : ""}`}
                        >
                          <span className="submenu-dot"></span>
                          <span>{sub.name}</span>
                        </Nav.Link>
                      );
                    })}

                  </div>
                </Collapse>

              </>
            )}

          </div>
        ))}

      </Nav>

      <hr className="border-secondary my-4" />

      <Button
        variant="outline-warning"
        className="w-100 d-flex align-items-center justify-content-center gap-2"
        onClick={handleLogout}
      >
        <BoxArrowRight size={18} />
        Logout
      </Button>
    </div>
  );

  return (
    <>
      <Navbar bg="primary" variant="dark" className="px-3 shadow-sm">
        <Button variant="outline-light" onClick={() => setShow(true)}>
          <List />
        </Button>
        <Navbar.Brand className="ms-3 fw-bold">
          Admin Panel
        </Navbar.Brand>
      </Navbar>

      <Container fluid>
        <Row>
          <Col
            md={3}
            lg={2}
            className="d-none d-md-block bg-dark bg-gradient shadow-lg"
            style={{ minHeight: "100vh" }}
          >
            <SidebarContent />
          </Col>
          <Col md={9} lg={10} className="p-4">
            <Outlet />
          </Col>

        </Row>
      </Container>

      <Offcanvas
        show={show}
        onHide={() => setShow(false)}
        className="bg-dark text-light"
      >
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Admin Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <SidebarContent />
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}


export default AdminLayout;
