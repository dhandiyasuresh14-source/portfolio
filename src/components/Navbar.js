import React from "react";
import { Link } from "react-router-dom";
import atom from "./image/atom.png";

function Navbar() {
  return (
    <nav
      className="container-fluid"
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "40px 40px",
        fontWeight: "bold",
        color: "white",
        background: "rgba(12, 16, 95, 0.5)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <img
        src={atom}
        alt="Logo"
        style={{ height: "40px" }}
      />

      <ul
        style={{
          display: "flex",
          gap: "20px",
          listStyle: "none",
          fontWeight: "bold"
        }}
      >
        <li><Link to="/#about">About</Link></li>
        <li><Link to="/#services">Services</Link></li>
        <li><Link to="/#portfolio">Portfolio</Link></li>
        <li><Link to="/#clients">Clients</Link></li>
        <li><Link to="/#work">Work</Link></li>
        <li><Link to="/#statistics">Statistics</Link></li>
        <li><Link to="/#blog">Blog</Link></li>
        <li><Link to="/#contact">Contact</Link></li>
      </ul>

    </nav>
  );
}

export default Navbar;