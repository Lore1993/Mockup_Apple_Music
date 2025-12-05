import { Row, Col, Button } from "react-bootstrap";
import { FaAngleRight } from "react-icons/fa";

function AltroDaEsplorare() {
  return (
    <section className="mb-4">
      <h3 className="text-white mb-3">Altro da Esplorare</h3>

      <Row className="g-3">
        {/* 1 */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Esplora per genere</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 2  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Decenni</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 3  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Attività e stati d'animo</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 4  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Worldwide</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 5  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Classifiche</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 6  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Audio spaziali</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 7  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Video musicali</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 8  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Nuovi artisti</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>

        {/* 9  */}
        <Col xs={12} md={4}>
          <Button className="w-100 bg-secondary bg-opacity-50 text-danger d-flex justify-content-between align-items-center border-0">
            <span>Hit del passato</span>
            <FaAngleRight color="red" />
          </Button>
        </Col>
      </Row>
    </section>
  );
}

export default AltroDaEsplorare;