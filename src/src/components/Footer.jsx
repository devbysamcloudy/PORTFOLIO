import React from "react";

function Footer() {
  const year = new Date().getFullYear();
  
  console.log("Footer loaded");

  const footerStyle = {
    backgroundColor: "#333",
    color: "white",
    textAlign: "center",
    padding: "20px",
    marginTop: "50px",
    position: "relative",
    bottom: "0",
    width: "100%"
  };

  const textStyle = {
    margin: "0",
    fontSize: "14px"
  };

  return (
    <footer style={footerStyle}>
      <p style={textStyle}>
        © {year}  Portfolio. All rights reserved.
      </p>
      <p style={textStyle}>
        Built with React ⚛️
      </p>
    </footer>
  );
}

export default Footer;
