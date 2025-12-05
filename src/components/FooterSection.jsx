import { Container, Row, Col } from "react-bootstrap";
import { FaCopyright } from "react-icons/fa";

function FooterSec() {
  return (
    <footer className="bg-secondary bg-opacity-50 text-white py-3 mt-4">
      <Container>
        {/* Row 1: Lingue */}
        <Row className="mb-2">
          <Col className="text-center text-white-50">
            Italiano | English
          </Col>
        </Row>

        {/* Row 2: Copyright */}
        <Row className="mb-2">
          <Col className="text-center">
            <span className="text-white-50">
              <FaCopyright /> 2024{" "}
            </span>
            <span className="text-white">Apple Inc.</span>
            <span className="text-white-50">. Tutti i diritti riservati</span>
          </Col>
        </Row>

        {/* Row 3: Link servizi */}
        <Row>
          <Col className="text-center text-white">
            Condizioni dei servizi internet | Apple Music and Privacy | Avviso sui cookie | Supporto | Feedback
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default FooterSec;