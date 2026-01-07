import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "SDE (Entry Level) | Java, SQL, Spring Boot | DSA, OOP, DBMS | Passion for Backend Development",
          "Entry-Level Software Engineer | Java • Python • SQL | REST APIs | DSA & Problem-Solving Focused",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
