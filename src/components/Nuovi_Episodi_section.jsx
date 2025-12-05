
import { Row, Col, Card } from "react-bootstrap";
import { FaAngleRight } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';

function NuoviEpisodi () {
return  (
    <section className="mb-4">
      <h3 className="text-white mb-3">Nuovi episodi radio  <FaAngleRight/></h3>

      <Row className="d-flex justify-content-between">
        {/* Card 1 */}
        <Col xs={12} md={4} lg={2} className="mb-3">
          <Card className="bg-dark text-white">
            <Card.Img variant="top" src="src/assets/assets/images/2a.png" />
            <Card.Body>
              <Card.Title className="text-white-50">
                Prologo con abuelo
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>

        {/* Card 2 */}
        <Col xs={12} md={4} lg={2} className="mb-3">
          <Card className="bg-dark text-white">
            <Card.Img variant="top" src="src/assets/assets/images/2b.png" />
            <Card.Body>
              <Card.Title className="text-white-50">
                The Wanderer
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>

        {/* Card 3 */}
        <Col xs={12} md={4} lg={2} className="mb-3">
          <Card className="bg-dark text-white">
            <Card.Img variant="top" src="src/assets/assets/images/2c.png" />
            <Card.Body>
              <Card.Title className="text-white-50">
               Michael Buble' and Carly Pearce
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>

        {/* Card 4 - visibile solo desktop */}
        <Col xs={12} md={4} lg={2} className="mb-3 d-none d-md-block">
          <Card className="bg-dark text-white">
            <Card.Img variant="top" src="src/assets/assets/images/2d.png" />
            <Card.Body>
              <Card.Title className="text-white-50">
               Stephan Moccio: The zane Lowe interview
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>

        {/* Card 5 - visibile solo desktop */}
        <Col xs={12} md={4} lg={2} className="mb-3 d-none d-md-block">
          <Card className="bg-dark text-white">
            <Card.Img variant="top" src="src\assets\assets\images\2e.png" />
            <Card.Body>
              <Card.Title className="text-white-50">
                Chart spotlight: Julia Michaels
              </Card.Title>
            </Card.Body>
          </Card>
        </Col>
    
      </Row>
    </section>
  );

}

export default NuoviEpisodi

