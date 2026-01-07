import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Yogesh Venkatampalli</span>{" "}
            from <span className="purple">Tirupati, Andhra Pradesh, India</span>.
            <br />
            I’m currently a{" "}
            <span className="purple">Computer Science Undergraduate</span>{" "}
            passionate about{" "}
            <span className="purple">Software Engineering</span>.
            <br />I’m pursuing my <span className="purple">B.Tech</span> in{" "}
            <span className="purple">Computer Science and Engineering</span> at{" "}
            <span className="purple">Mohan Babu University </span> Secured with <span className="purple"> CGPA of 9.01 </span>.
            <br />
            <br />
            Outside of coding, I enjoy activities that help me stay curious and
            balanced:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Solving DSA & Coding Challenges 💻
            </li>
            <li className="about-activity">
              <ImPointRight /> Playing Cricket 🏏
            </li>
            <li className="about-activity">
              <ImPointRight /> Adventure Travel & Exploring 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Build scalable systems, learn continuously, and create impact."
          </p>
          <footer className="blockquote-footer">Yogesh</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
