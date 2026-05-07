import React, { useEffect, useRef, useState } from "react";

function About() {
  const sectionRef = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section" ref={sectionRef}>
      <div className="container grid grid-2" style={{ gap: "40px", alignItems: "center" }}>

        {/* Left Side */}
        <div>
          <h2 style={{ fontSize: "40px", color: "steelblue", marginBottom: "20px",textShadow: "0 0 10px rgba(123, 97, 255, 0.6)", fontWeight:"bold" }}>
            WHO AM I?
          </h2>

          <h3 style={{ marginBottom: "15px", fontWeight:"bold" }}>
            I'm NEERU, a Web Designer & Photographer
          </h3>

          <p style={{ color: "#555", lineHeight: "1.6" }}>
            I am a web developer who loves turning ideas into interactive and visually appealing websites. I enjoy learning new technologies and continuously improving my skills by building real-world projects.
          </p>
        </div>

        {/* Right Side (Skills) */}
        <div className="p-8 rounded-xl shadow-md hover:-translate-y-1 hover:shadow-xl transition duration-300"style={{background:"powderblue"}}>
          <Skill name="HTML & CSS" percent={85} visible={visible} />
          <Skill name="Python" percent={70} visible={visible} />
          <Skill name="JavaScript" percent={98} visible={visible} />
        </div>

      </div>
    </section>
  );
}

/* Skill Component */
function Skill({ name, percent, visible }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", color: "#fff" }}>
  <span style={{ color: "grey" }}>{name}</span>
  <span style={{ color: "grey" }}>{percent}%</span>
</div>

      <div style={{
        width: "100%",
        height: "8px",
        background: "white",
        borderRadius: "5px",
        marginTop: "5px"
      }}>
        <div
          style={{
            width: visible ? `${percent}%` : "0%",
            height: "100%",
            background: "rgba(12, 16, 95, 0.5)",
            borderRadius: "5px",
            transition: "width 1s ease-in-out"
          }}
        ></div>
      </div>

    </div>
  );
}

export default About;