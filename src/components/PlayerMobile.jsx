import { Container } from "react-bootstrap";
import { FaPlay, FaStepForward } from "react-icons/fa";

function PlayerM() {
  return (
    <Container
      fluid
      className="d-flex align-items-center justify-content-between p-2 bg-dark position-fixed bottom-0 start-0 end-0"
      style={{ zIndex: 1050, gap: "1rem" }}
    >
      {/* Immagine cover a sinistra */}
      <div className="d-flex align-items-center">
        <img
          src="src/assets/assets/images/2f.png"
          alt="Cover"
          height={50}
          className="me-2"
        />
      </div>

      {/* Icone a destra */}
      <div className="d-flex align-items-center" style={{ gap: "1rem" }}>
        <FaPlay color="rgba(255,255,255,0.5)" size={24} style={{ cursor: "pointer" }} />
        <FaStepForward color="rgba(255,255,255,0.5)" size={24} style={{ cursor: "pointer" }} />
      </div>
    </Container>
  );
}

export default PlayerM;