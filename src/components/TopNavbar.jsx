import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function TopNavbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar bg="white" expand="md" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/home">
          Airline Ticket System
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Nav className="align-items-center">

            <Nav.Item className="me-3">
              <Button variant="outline-primary" size="sm" as={Link} to="/home">
                Home
              </Button>
            </Nav.Item>

            {!isAuthenticated ? (
              <Nav.Item>
                <Button variant="primary" as={Link} to="/login">
                  Sign In / Register
                </Button>
              </Nav.Item>
            ) : (
              <>
                <span className="me-3">
                  Hi, {user?.name || user?.username}
                </span>

                <Button variant="outline-success" as={Link} to="/my-bookings">
                  My Bookings
                </Button>

                <Button variant="danger" className="ms-2" onClick={handleLogout}>
                  Sign Out
                </Button>
              </>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
