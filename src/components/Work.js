import React from "react";
import imgSpotify from "./image/spotify.png";
import imgMicrosoft from "./image/microsoft.png";
import imgFedex from "./image/fedex.png";

const workData = [
  {
    company: "Spotify",
    img: imgSpotify,
    date: "Apr 2015 - Mar 2018",
    role: "Frontend Developer",
    desc: "A frontend developer builds the visual and interactive parts of websites that users see and use, focusing on design, responsiveness, and user experience."
  },
  {
    company: "Microsoft",
    img: imgMicrosoft,
    date: "Mar 2018 - September 2019",
    role: "Software Engineer",
    desc: "A software engineer designs, develops, and maintains software systems by applying programming, problem-solving, and engineering principles."
  },
  {
    company: "FedEx",
    img: imgFedex,
    date: "October 2019 - Feb 2021",
    role: "DevOps Engineer",
    desc: "A DevOps engineer connects development and operations by automating deployment, improving system performance, and ensuring smooth software delivery."
  }
];

function Work() {
  return (
    <section id="work" className="section" style={{ background: "#f9f9f9" }}>
      <div className="container">

        {/* Heading */}
        <h2 style={{
          textAlign: "center",
          fontSize: "42px",
          color: "navy",
          fontWeight:"bold",
        }}>
          MY WORK EXPERIENCE
        </h2>

        <p style={{ textAlign: "center", marginBottom: "60px", color: "#36454F"  , fontSize:"20px"}}>
          Here's what I did before freelancing
        </p>

        {/* Timeline */}
        <div className="timeline">

          {workData.map((w, i) => (
            <div key={i} className="timeline-item">

              {/* Left (Company) */}
              <div className="left">
                <img src={w.img} alt={w.company} />
              </div>

              {/* Center Line Dot */}
              <div className="center">
                <span className="dot"></span>
              </div>

              {/* Right (Details) */}
              <div className="right">
                <span className="date">{w.date}</span>
                <h3>{w.role}</h3>
                <p>{w.desc}</p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Work;