import React from "react";
import { FaCode, FaPenNib, FaMobileAlt } from "react-icons/fa";
import web from "./image/web.png";
import write from "./image/write.png";
import mobile from "./image/mobile.png";
import email from "./image/email.png";
import design from "./image/design.png";
import ui from "./image/ui.png";

const services = [
  {
    title: "Web Development",
    img: web,
    desc: "Building responsive and modern websites using latest technologies."
  },
  {
    title: "Technical Writing",
    img: write,
    desc: "Creating clear and engaging technical content for users and developers."
  },
  {
    title: "Mobile Development",
    img: mobile,
    desc: "Designing and developing mobile-friendly applications and interfaces."
  },
  {
    title: "Email Development",
    img: email,
    desc: "Crafting responsive and visually appealing email templates."
  },
  {
    title: "Graphic Design",
    img: design,
    desc: "Designing creative visuals, logos, and branding materials."
  },
  {
    title: "Web Design",
    img: ui,
    desc: "Designing clean, modern, and user-friendly website interfaces."
  }
];

function Services() {
  return (
    <section id="services" className="section" style={{ background: "#000080" }}>
      <div className="container">

        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            color: "ivory",
            marginBottom: "10px",
            fontWeight:"bold",
          }}
        >
          HERE'S WHAT I'M GOOD AT
        </h2>

        <p style={{ textAlign: "center", color: "beige", marginBottom: "40px", fontSize:"20px", }}>
          I craft clean and modern digital experiences
        </p>

        {/* Cards */}
        <div className="grid grid-3" style={{ gap: "30px" }}>
          {services.map((s, i) => (
            <div
              key={i}
              className="service-card"
              style={{
                background: "#FFFD0",
                padding: "30px",
                textAlign: "center",
                borderRadius: "12px",
                transition: "all 0.3s ease",
                border: "1px solid #f1f1f1"
              }}
            >
              {/* Image */}
              <div style={{ marginBottom: "15px" }}>
              <img
                src={s.img}
                alt={s.title}
                style={{ objectFit: "contain" }}
              />
            </div>

              {/* Title */}
              <h3
                style={{
                  marginBottom: "10px",
                  color: "#0A0A0A",
                  fontSize: "18px"
                }}
              >
                {s.title}
              </h3>

              {/* Description */}
              <p style={{ color: "#555", fontSize: "14px" }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;    