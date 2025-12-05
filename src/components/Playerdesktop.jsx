import React from "react";
import { FaRandom, FaStepBackward, FaPlay, FaStepForward, FaRedo } from "react-icons/fa";
import { Container } from "react-bootstrap";

function PlayerD() {
  return (
    <Container
      className="d-flex justify-content-center align-items-center bg-secondary bg-opacity-50 p-2 rounded"
      style={{ gap: "1rem", width: "300px" }}
    >
      <FaRandom color="black" size={20} style={{ cursor: "pointer" }} />
      <FaStepBackward color="black" size={20} style={{ cursor: "pointer" }} />
      <FaPlay color="black" size={24} style={{ cursor: "pointer" }} />
      <FaStepForward color="black" size={20} style={{ cursor: "pointer" }} />
      <FaRedo color="black" size={20} style={{ cursor: "pointer" }} />
    </Container>
  );
}

export default PlayerD;
