import React from "react";
import img2 from "./image/img2.jpg";
import img3 from "./image/img3.jpg";
import img4 from "./image/img4.jpg";
import img5 from "./image/img5.jpg";

const projects = [
  { img: img2 },
  { img: img3 },
  { img: img4 },
  { img: img5 }
];

function Portfolio() {
  return (
    <section id="portfolio" className="section" style={{ background: "#fff" }}>
      <div className="container">

        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "42px",
            color: "navy",
            marginBottom: "10px",
            fontWeight:"bold",
          }}
        >
          CHECK OUT MY PORTFOLIO
        </h2>

        <p style={{ textAlign: "center", color: "#36454F", marginBottom: "40px", fontSize:"20px" }}>
          Here's what I have done with the past
        </p>

        {/* Grid */}
        <div className="grid grid-2" style={{ gap: "30px" }}>
          {projects.map((p, i) => (
            <div key={i} className="portfolio-card">

              {/* Image */}
              <img
                src={p.img}
                alt=""
                style={{ width: "100%", borderRadius: "10px" }}
              />

              {/* Overlay */}
              <div className="overlay">
                <h3>Project {i + 1}</h3>
                <p>Category</p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Portfolio;