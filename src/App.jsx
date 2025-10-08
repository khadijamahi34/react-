// src/App.jsx
import React from "react";
import "./App.css";
import heroImg from "./assets/H9v73F.jpg";

/* Small, self-contained components inside this file for simplicity */
function Navbar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">K. Mahi</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="cta">Hire me</button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header id="home" className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>Hi, I'm Khadija Mahi</h1>
        <p className="subtitle">Frontend Developer — building accessible & beautiful interfaces</p>
        <div className="hero-actions">
          <a className="btn" href="#work">See my work</a>
          <a className="btn ghost" href="#contact">Contact</a>
        </div>
      </div>
    </header>
  );
}

const sampleProjects = [
  {
    title: "Portfolio Website",
    desc: "Responsive single-page portfolio built with React and Vite.",
    tags: ["React", "Vite", "CSS"]
  },
  {
    title: "E-commerce UI",
    desc: "Product listing and cart UI with clean micro-interactions.",
    tags: ["HTML", "CSS", "JS"]
  },
  {
    title: "Game Landing",
    desc: "Animated landing page for a mobile game.",
    tags: ["Animation", "SVG", "JS"]
  }
];

function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <h2>Selected Work</h2>
        <p className="lead">A few projects showing the range of my front-end work.</p>
        <div className="grid">
          {sampleProjects.map((p, i) => (
            <article key={i} className="card">
              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
              <div className="card-footer">
                <a className="link" href="#contact">View</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-grid">
        <div>
          <h2>About me</h2>
          <p>
            I design and build user interfaces with a focus on clarity, accessibility, and performance.
            I love turning ideas into polished products and collaborating across teams.
          </p>
          <ul className="meta">
            <li><strong>Location:</strong> Pakistan</li>
            <li><strong>Available:</strong> Freelance / Remote</li>
            <li><strong>Skills:</strong> React, JavaScript, CSS, Responsive Design</li>
          </ul>
        </div>
        <div className="skills">
          <h3>Skills</h3>
          <div className="skill-list">
            <div className="skill"><span>React</span></div>
            <div className="skill"><span>JS</span></div>
            <div className="skill"><span>Accessibility</span></div>
            <div className="skill"><span>Performance</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <div>
          <h2>Let's work together</h2>
          <p>Interested in working together or have a question? Send a message — I'll reply soon.</p>
          <p className="muted">Or email: <a href="mailto:Khadijamahi774@gmail.com">Khadijamahi774@gmail.com</a></p>
        </div>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); window.location = "mailto:hello@example.com"; }}>
          <label>
            <span>Name</span>
            <input required type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            <span>Email</span>
            <input required type="email" name="email" placeholder="you@domain.com" />
          </label>
          <label>
            <span>Message</span>
            <textarea required name="message" rows="5" placeholder="Tell me about your project..." />
          </label>
          <button className="btn" type="submit">Send message</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} Khadija Mahi. All rights reserved.</div>
        <div className="socials">
          <a href="#" aria-label="Twitter">Twitter</a>
          <a href="#" aria-label="GitHub">GitHub</a>
          <a href="#" aria-label="LinkedIn">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
