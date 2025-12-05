import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FaBars } from "react-icons/fa";
import PlayerM from './PlayerMobile';

function NavbarMobile() {
  return (
    <>
    <Navbar expand="lg" className="bg-dark">
      <Container className="d-flex justify-content-between align-items-center">
        {/* Dropdown / hamburger a sinistra */}
        <Nav>
          <NavDropdown
            title={<FaBars color="red" size={24} />}
            id="basic-nav-dropdown"
            menuVariant="dark" // menu scuro
          >
            <NavDropdown.Item href="#action/3.3">Pupo's collection</NavDropdown.Item>
          </NavDropdown>
        </Nav>

        {/* Logo al centro */}
        <Navbar.Brand className="mx-auto">
          <img
            src='src/assets/assets/logos/music.svg'
            alt="Logo"
            height="40"
            className="d-inline-block align-top"
          />
        </Navbar.Brand>

        {/* Link Accedi a destra */}
        <Nav>
          <Nav.Link href="/" className="text-danger">
            Accedi
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
    <PlayerM/>
    </>
  );
}

export default NavbarMobile;