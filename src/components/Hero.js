import React from "react";
import img1 from "./image/img1.png";

function Hero() {
  return (
    <section style={{
      color: "#fff",
      padding: "180px 130px",
      background: "rgba(12, 16, 95, 0.5)",
      backdropFilter: "blur(10px)"
    }}>

      <div
        className="container-fluid grid grid-2"
        style={{
          alignItems: "center",
          display: "flex",
          gap: "30px", // 🔥 brings image & text closer
          padding: "20px",
          borderRadius: "10px"
        }}
      >

        {/* IMAGE */}
        <div>
          <img
            src={img1}
            alt="profile"
            style={{
              width: "200px",        // 🔥 smaller image
              height: "200px",
              borderRadius: "50%",
              border: "5px solid white" // 🔥 border around image
            }}
          />
        </div>

        {/* TEXT */}
        <div>
          <h1 style={{
            fontSize: "60px",   // 🔥 big text
            fontWeight: "bold",
            margin: 0
          }}>
            Hello I'm NEERU!
          </h1>

          <p style={{
            fontSize: "20px",
            marginTop: "10px"
          }}>
            Web Designer & Photographer
          </p>
        </div>

      </div>
    </section>
  );
}

export default Hero;