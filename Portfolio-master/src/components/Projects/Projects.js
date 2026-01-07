import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import editor from "../../Assets/Projects/codeEditor.png";
import chatify from "../../Assets/Projects/chatify.png";
import bitsOfCode from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Software Engineer Intern — Bluestock Fintech"
              description="(May 12, 2025 – Aug 12, 2025)\nBuilt a real-time IPO analytics platform used for evaluating public offerings. Aggregated 50+ financial datasets, developed broker comparison (Angel One vs Zerodha), implemented filters, metrics dashboards, and improved data accuracy and usability for investors."
              ghLink="https://github.com/Venkatampalliyogesh"
            />
          </Col>


          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="HappyKart – E-Commerce Platform"
              description="Scalable MERN-based e-commerce platform with microservices, product catalog, cart, and secure checkout for modern online retail."
              ghLink="https://github.com/Venkatampalliyogesh"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Secure Cloud File Storage "
              description="Academic Final Year Project End-to-end encrypted cloud storage (Dropbox clone) using AWS Lambda, API Gateway, and S3 with password-protected file sharing."
              ghLink="https://github.com/Venkatampalliyogesh"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="ATM System (Core Java)"
              description="Modular ATM simulation supporting authentication, balance checks, deposits, and withdrawals using OOP, exception handling, and unit testing."
              ghLink="https://github.com/Venkatampalliyogesh"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
