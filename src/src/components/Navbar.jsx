import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  console.log("Navbar is showing");

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem",
    background: "#f0f0f0",
    borderBottom: "2px solid #ccc"
  };

  const titleStyle = {
    color: "#333",
    fontSize: "24px",
    fontWeight: "bold"
  };

  const linkBox = {
    display: "flex",
    gap: "20px"
  };

  const linkStyle = {
    textDecoration: "none",
    color: "#007BFF",
    fontSize: "18px"
  };

  return (
    <nav style={navStyle}>
      <h2 style={titleStyle}>Max Portfolio</h2>
      
      <div style={linkBox}>
        <Link style={linkStyle} to="/">
          Home
        </Link>
        
        <Link style={linkStyle} to="/contact">
          Contact
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
