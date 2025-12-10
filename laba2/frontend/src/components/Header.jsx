import React from "react";
import "./Header.css";
import { Navbar, Container, Nav } from "react-bootstrap";

function Header() {
  return (
    <Navbar expand="lg" className="custom-navbar">
      <Container>
        <Navbar.Brand className="navbar-title">Екологічний моніторинг</Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" className="toggle-btn" />

        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto nav-links">
            <Nav.Link href="/" className="nav-item-link">Головна</Nav.Link>
            <Nav.Link href="#stations" className="nav-item-link">Станції</Nav.Link>
            <Nav.Link href="#measurements" className="nav-item-link">Вимірювання</Nav.Link>
          </Nav>

          <div className="server-status">
            Сервер: <span className="status-ok">healthy</span>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
