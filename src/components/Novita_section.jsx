
import { Row, Col, Card } from "react-bootstrap";

function NovitaSection() {
  return (
    <section className="mb-4">
      {/* Titolo sezione */}
      <h4 className="text-white mb-3">NOVITÀ</h4>
<hr className="text-white" />
      <Row>
        {/* Colonna 1 */}
        <Col md={6} className="mb-3">
          <Card className="bg-dark text-white ">
            <Card.Body>
              <small className="text-secondary">Nuova stazione radio</small>
              <p>Rilassati, al resto ci pensiamo noi.</p>
              <p>Ascolta apple music chill</p>
            </Card.Body>
            <Card.Img variant="bottom" src="src/assets/assets/images/1a.png" />
          </Card>
        </Col>

        {/* Colonna 2 */}
        <Col md={6} className="mb-3">
          <Card className="bg-dark text-white d-flex flex-column h-100">
            <Card.Body>
              <small className="text-secondary">Nuova stazione radio</small>
              <p>Ecco la nuova casa latina</p>
            </Card.Body>
            <Card.Img variant="bottom" src="src/assets/assets/images/1b.png" className="mt-auto" />
          </Card>
        </Col>
      </Row>
    </section>
  );
}

export default NovitaSection;