import React from "react";
import img6 from "./image/img6.png"; // Coca Cola
import img7 from "./image/img7.png"; // Amazon
import img8 from "./image/img8.png"; // Netflix
import img9 from "./image/img9.png"; // Apple
import img10 from "./image/img10.png"; // Stripe

const clients = [
  { name: "Coca Cola", img: img6 },
  { name: "Amazon", img: img7 },
  { name: "Netflix", img: img8 },
  { name: "Apple", img: img9 },
  { name: "Stripe", img: img10 },
];

function Clients() {
  return (
    <section id="clients" className="section" style={{ background: "#fafafa" }}>
      <div className="container">

        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
            color: "navy",
            marginBottom: "50px",
            fontWeight:"bold",
          }}
        >
          My Latest Clients
        </h2>

        {/* Clients Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px"
          }}
        >
          {clients.map((c, i) => (
            <div
              key={i}
              style={{
                flex: "1",
                minWidth: "120px",
                textAlign: "center",
                padding: "20px",
                background: "#B0E0E6",
                borderRadius: "10px",
                transition: "0.3s"
              }}
              className="client-card"
            >
              {/* Placeholder Image */}
              <img
                src={c.img}
                alt={c.name}
                style={{
                  maxWidth: "100%",
                  opacity: "0.7"
                }}
              />

              {/* Optional name (you can remove if not needed) */}
              <p style={{ marginTop: "10px", fontSize: "13px", color: "#555" }}>
                {c.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Clients;