import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import './Navbar.css';

function NavbarComponent({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <Navbar bg="light" expand="lg" sticky="top" className="navbar-custom">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          📊 FB Reporting
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="mx-2">
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} to="/report" className="mx-2">
              New Report
            </Nav.Link>
            <Nav.Link as={Link} to="/clock" className="mx-2">
              🕐 Clock
            </Nav.Link>
            <div className="d-flex align-items-center ms-3">
              <span className="me-3">
                👤 {user?.name || 'User'}
              </span>
              <Button 
                variant="danger" 
                size="sm"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;