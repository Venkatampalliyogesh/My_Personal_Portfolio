import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.jpg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row
          style={{
            alignItems: "flex-start"
          }}
        >
          {/* LEFT TEXT */}
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em", marginTop: "0px" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>

            <p className="home-about-body">
              I’m a Computer Science undergraduate passionate about building
              scalable, reliable software systems and continuously improving
              user experience through clean and efficient code.
              <br />
              <br />
              I have strong foundations in
              <i>
                <b className="purple">
                  {" "}
                  Java, Data Structures & Algorithms, SQL, and JavaScript{" "}
                </b>
              </i>
              and enjoy working primarily on backend development while exploring
              full-stack technologies.
              <br />
              <br />
              My areas of interest include developing
              <i>
                <b className="purple">
                  {" "}
                  Web Applications, REST APIs,{" "}
                </b>
              </i>
              and designing systems that are scalable, secure, and maintainable.
              <br />
              <br />
              Whenever possible, I like building projects using
              <b className="purple"> Spring Boot </b> and modern frameworks like{" "}
              <i>
                <b className="purple">React.js</b>, while following{" "}
                <b className="purple">OOP</b> and{" "}
                <b className="purple">SOLID</b> principles.
              </i>
            </p>
          </Col>

          {/* RIGHT AVATAR */}
          <Col
            md={4}
            className="myAvtar"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              paddingTop: "0px"
            }}
          >
            <Tilt>
              <img
                src={myImg}
                className="img-fluid"
                alt="avatar"
                style={{
                  maxWidth: "260px"
                }}
              />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
