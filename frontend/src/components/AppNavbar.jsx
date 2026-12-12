import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function AppNavbar() {
  return (
    <Navbar variant="dark" className="app-navbar">
      <Container className="navbar-inner">
        <Navbar.Brand as={NavLink} to="/" className="navbar-brand-custom">
          <img
            src="/images/insegna.png"
            alt="Pub Paninoteca Felix"
            className="navbar-logo"
          />
        </Navbar.Brand>
        <Nav className="navbar-links">
          <Nav.Link as={NavLink} to="/">
            Home
          </Nav.Link>
          <Nav.Link as={NavLink} to="/menu">
            Menu
          </Nav.Link>
          <Nav.Link as={NavLink} to="/birre">
            Birre
          </Nav.Link>
          <Nav.Link as={NavLink} to="/contatti">
            Contatti
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
