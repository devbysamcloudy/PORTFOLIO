import React, { useState } from "react";
import Navbar from "../components/Navbar";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function send(e) {
    e.preventDefault();
    console.log("Sending form!");
    alert("Thanks for your message!");
    setName("");
    setEmail("");
    setMsg("");
  }

  return (
    <div>
      <Navbar />
      <main className="contact">
        <section className="contact-box">
          <h1>Contact Me</h1>
          <p className="contact-text">
            Have a project idea? Send me a message.
          </p>
          <form className="contact-form" onSubmit={send}>
            <label>
              Name
              <input 
                type="text" 
                placeholder="Your name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
            <label>
              Email
              <input 
                type="email" 
                placeholder="yourname@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label>
              Message
              <textarea 
                placeholder="Write your message..." 
                rows="6"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                required
              ></textarea>
            </label>
            <button type="submit" className="btn blue">
              Send Message
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Contact;
