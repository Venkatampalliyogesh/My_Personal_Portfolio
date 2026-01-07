import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  return (
    <>
      <Particle />
      <Container fluid className="about-section">
        <Container>

          <Row
            style={{
              justifyContent: "center",
              padding: "10px",
              alignItems: "flex-start"
            }}
          >

            {/* LEFT CONTENT */}
            <Col
              md={7}
              style={{
                paddingTop: "0px",
                paddingBottom: "50px"
              }}
            >
              <h1 style={{ fontSize: "2.1em", paddingBottom: "20px", marginTop: "0px" }}>
                Know Who <strong className="purple">I'M</strong>
              </h1>
              <Aboutcard />
            </Col>

            {/* RIGHT IMAGE */}
            <Col
              md={5}
              className="about-img"
              style={{
                paddingTop: "0px",
                paddingBottom: "50px",
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start"
              }}
            >
              <img
                src={laptopImg}
                alt="about"
                className="img-fluid"
                style={{
                  maxWidth: "320px",
                  marginTop: "0px"
                }}
              />
            </Col>

          </Row>

          <h1 className="project-heading">
            Professional <strong className="purple">Skillset</strong>
          </h1>

          <Techstack />

          <h1 className="project-heading">
            <strong className="purple">Tools</strong> I use
          </h1>

          <Toolstack />

          <Github />

        </Container>
      </Container>
    </>
  );
}

export default About;
