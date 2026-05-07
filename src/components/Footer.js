import React from "react";
import footer from "./image/footer.png"; 

function Footer() {
  const icons = [
    "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
    "https://cdn-icons-png.flaticon.com/512/145/145807.png",
    "https://cdn-icons-png.flaticon.com/512/733/733553.png",
    "https://cdn-icons-png.flaticon.com/512/733/733579.png",
    "https://cdn-icons-png.flaticon.com/512/733/733609.png"
  ];

  const links = ["about", "services", "portfolio", "blog", "contact"];

  return (
    
          <footer style={{
        backgroundImage: `url(${footer})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#F5F5F5",
        padding: "70px 20px 20px",
        position: "relative"
      }}>

        <div style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.6)"
        }}></div>

      {/* TOP GRID */}
      <div style={{
        maxWidth: "1100px",
        margin: "auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "40px",
        position: "relative",
        zIndex: 1,
      }}>

        {/* LEFT */}
        <div>
          <h2 style={{ color: "beige" }}>YourName</h2>
          <p style={{ color: "#FFFAFA", marginTop: "12px", lineHeight: "1.7" }}>
            I create modern, responsive and user-friendly websites.
            Focused on clean UI and smooth UX.
          </p>
        </div>

        {/* QUICK LINKS → 2 COLUMN */}
        <div>
          <h3>Quick Links</h3>

          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            marginTop: "10px",
            gap: "8px"
          }}>
            {links.map((id) => (
              <a
                key={id}
                href={`/#${id}`}
                style={{
                  color: "#aaa",
                  textDecoration: "none",
                  transition: "0.3s"
                }}
                onMouseOver={(e) => e.target.style.color = "#fff"}
                onMouseOut={(e) => e.target.style.color = "#aaa"}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        </div>

        {/* SOCIAL → STRAIGHT LINE */}
        <div>
          <h3>Connect</h3>

          <div style={{
            display: "flex",
            gap: "12px",
            marginTop: "12px",
            flexWrap: "nowrap"
          }}>
            {icons.map((icon, i) => (
              <a key={i} href="#" target="_blank" rel="noreferrer">
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.05)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "0.3s"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px) scale(1.1)";
                    e.currentTarget.style.boxShadow = "0 0 15px rgba(95,46,234,0.6)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <img src={icon} alt="icon" width="18" />
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* BOTTOM → TEXT LEFT + ICONS RIGHT */}
      <div style={{
        marginTop: "50px",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        paddingTop: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap"
      }}>

        {/* LEFT TEXT */}
        <p style={{
          fontSize: "14px",
          color: "#FFFD8B",
          margin: 0
        }}>
          © Copyright 2022 • Distributed by ThemeWagon • All rights reserved, ATOM
        </p>

        {/* RIGHT ICON LINE */}
        <div style={{
          display: "flex",
          gap: "12px",
          marginTop: "10px"
        }}>
          {icons.map((icon, i) => (
            <img
              key={i}
              src={icon}
              alt="icon"
              width="18"
              style={{ opacity: 0.7 }}
            />
          ))}
        </div>

      </div>

    </footer>
  );
}

export default Footer;