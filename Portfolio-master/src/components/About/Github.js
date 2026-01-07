import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Github() {
  return (
    <Container fluid className="github-section">
      <Container>
        <Row style={{ justifyContent: "center", paddingBottom: "20px" }}>
          <h1 className="project-heading">
            Days I <strong className="purple">Code</strong>
          </h1>
        </Row>

        <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
          <Col md={8} style={{ textAlign: "center" }}>
            <img
              src="https://leetcard.jacoblin.cool/Urs_Unique-yogi-1?theme=dark&font=Baloo&ext=contest"
              alt="LeetCode Stats"
              style={{
                width: "100%",
                maxWidth: "600px",
                borderRadius: "16px",
                boxShadow: "0 0 30px rgba(120,180,255,0.4)",
                border: "2px solid rgba(140,200,255,0.4)"
              }}
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Github;
