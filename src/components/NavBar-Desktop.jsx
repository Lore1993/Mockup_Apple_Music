import { Container, Row, Col, Navbar, Nav, FormControl, Button, InputGroup } from "react-bootstrap";
import { FaSearch, FaHome, FaBroadcastTower, FaMusic, FaUser } from "react-icons/fa";
import PlayerD from "./Playerdesktop";
import { useSelector } from "react-redux";
import { FaHeart } from "react-icons/fa";
function NavBarDesktop({ children }) {
 const favorites = useSelector((state) => state.favorites?.items ?? []);
  return (
    <Container fluid className="p-0 ">
      <Row>
        {/* Sidebar fissa a sinistra */}
        <Col
          xs={3}
          className="bg-dark text-white vh-100 d-flex flex-column p-3"
          style={{ minHeight: "100vh" }}
        >
          {/* Logo in cima */}
          <div className="mb-3 text-center">
            <img src='src/assets/assets/logos/music.svg' alt="Sidebar Logo" height="50" />
          </div>

          {/* Barra di ricerca */}
          <InputGroup className="mb-3">
            <InputGroup.Text className="bg-dark border-0">
              <FaSearch color="red" />
            </InputGroup.Text>
            <FormControl
              placeholder="Search"
              className="bg-dark text-danger border-0"
            />
          </InputGroup>

          {/* Menu principale */}
          <Nav className="flex-column mb-3">
            <Nav.Link href="/" className="text-white d-flex align-items-center">
              <FaHome color="red" className="me-2" /> Home
            </Nav.Link>
            <Nav.Link href="/" className="text-white d-flex align-items-center">
              <FaBroadcastTower color="red" className="me-2" /> Novità
            </Nav.Link>
            <Nav.Link href="/" className="text-white d-flex align-items-center">
              <FaMusic color="red" className="me-2" /> Radio
            </Nav.Link>
          </Nav>

          {/* Linea separatrice */}
          <hr className="text-white" />

          {/* Preferiti */}
         <div className="mt-3">
            <h6>Preferiti</h6>
            {favorites.length === 0 ? (
              <p className="text-white-50 small">Nessun brano salvato</p>
            ) : (
              <Nav className="flex-column">
                {favorites.map((track, idx) => (
                  <Nav.Link key={idx} className="text-white d-flex align-items-center">
                    <FaHeart color="white" className="me-2" />
                    <div className="d-flex flex-column">
                      <small className="text-white">{track.title}</small>
                      <small className="text-white-50">{track.artist}</small>
                    </div>
                  </Nav.Link>
                ))}
              </Nav>
            )}
          </div>
        </Col>

        {/* Contenuto principale con navbar */}
        <Col xs={9} className="p-0">
          {/* Navbar in alto */}
          <Navbar bg="dark" variant="dark" className="px-3 d-flex justify-content-between align-items-center">
            {/* Punto per il produttore da altro componente */}
            <div>
              <PlayerD/>
            </div>

            {/* Logo al centro */}
            <div className="bg-secondary d-flex justify-content-center align-items-center mx-auto"
              style={{ width: '300px'}}>
              <Navbar.Brand className="mx-auto">
                <img src='src/assets/assets/logos/apple.svg' alt="Logo" height="40" />
              </Navbar.Brand>
            </div>

            {/* Controlli a destra */}
            <div className="d-flex align-items-center">
              {/* Controllo volume */}
              <span className="me-3 text-white">🔊</span>
              {/* Bottone Accedi */}
              <Button variant="danger" className="d-flex align-items-center">
                <FaUser className="me-2 text-white" />
                Accedi
              </Button>
            </div>
          </Navbar>

          {/* MAIN con children */}
          <main style={{ flex: 1, padding: "1rem", overflowY: "auto" }}>
            {children}
          </main>
        </Col>
      </Row>
    </Container>
  );
}

export default NavBarDesktop;