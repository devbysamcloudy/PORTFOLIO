import React from "react";
import Navbar from "../components/Navbar";

function Home() {
  console.log("Home page loading...");

  function goToAbout() {
    console.log("About button clicked!");
    alert("About page coming soon!");
  }

  function goToServices() {
    console.log("Services button clicked!");
    alert("Services page coming soon!");
  }

  function goToProjects() {
    console.log("Projects button clicked!");
    alert("Projects page coming soon!");
  }

  return (
    <div>
      <Navbar />
      
      <main style={{ textAlign: "center", marginTop: "50px" }}>
        <h1 style={{ fontSize: "48px", color: "#333" }}>Hi There 👋</h1>
        
        <p style={{ fontSize: "24px", color: "#666", marginTop: "10px" }}>
          Frontend Developer
        </p>
        
        <p style={{ marginTop: "20px", color: "#888" }}>
          Welcome to my portfolio website!
        </p>

        <div style={{ marginTop: "30px", display: "flex", gap: "15px", justifyContent: "center" }}>
          <button className="btn blue" onClick={goToAbout}>
            About
          </button>
          <button className="btn blue" onClick={goToServices}>
            Services
          </button>
          <button className="btn blue" onClick={goToProjects}>
            Projects
          </button>
        </div>
      </main>
    </div>
  );
}

export default Home;
