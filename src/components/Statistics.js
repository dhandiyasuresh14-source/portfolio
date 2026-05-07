import React from "react";
import rocket from "./image/rocket.png";
import trophy from "./image/trophy.png";
import heart from "./image/heart.png";
import puzzle from "./image/puzzle.png";

const stats = [
  {
    icon: rocket,
    number: 12,
    label: "Finished Projects"
  },
  {
    icon: trophy,
    number: 3,
    label: "Awards Won"
  },
  {
    icon: heart,
    number: 8,
    label: "Happy Clients"
  },
  {
    icon: puzzle,
    number: 99,
    label: "Bugs Fixed"
  }
];

function Statistics() {
  return (
    <section
      id="statistics"
      style={{
        background: "midnightblue",
        padding: "80px 0"
      }}
    >
      
      <div
         className="container"
        style={{
           background: "#fff",
           borderRadius: "12px",
           padding: "60px 40px",   
           maxWidth: "1200px",    
           margin: "0 auto"
         }}
    >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "50px",
            textAlign: "center",
            alignItems: "center"
          }}
        >
          {stats.map((s, i) => (
           <div
  key={i}
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: "20px"
  }}
>
              
              {/* Icon */}
              <img
                src={s.icon}
                alt={s.label}
                style={{ width: "100px", opacity: "0.8" }}
              />

              {/* Text */}
              <div style={{ textAlign: "left" }}>
                <h2 style={{ margin: 0, color: "navy", fontSize: "40px" , fontWeight:"bold" }}>
                  {s.number}
                </h2>
                <p style={{ margin: 0, color: "#2F4F4F" , fontWeight:"bold" }}>
                  {s.label}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Statistics;