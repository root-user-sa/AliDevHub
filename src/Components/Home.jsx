import React from "react";
import {
  FaLaptopCode,
  FaUserTie,
  FaShoppingCart,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../index.css";

function Home() {
   const navigate = useNavigate();
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>I Build Modern Websites</h1>
          <p>
            Fast, responsive and professional websites for businesses,
            startups and personal brands.
          </p>
          <button className="cta-btn" onClick={() => navigate("/hire-me")}>
  Hire Me
  <span>→</span>
</button>
        </div>
      </section>

    {/* SERVICES */}
<section className="services">
  <div className="services-header">
    <span>What I Offer</span>
    <h2>My Services</h2>
    <p>
      Creating modern, scalable, and high-performance web applications
      tailored to your business needs.
    </p>
  </div>

  <div className="cards">
    <div className="card">
      <div className="icon">💻</div>
      <h3>Frontend Development</h3>
      <p>
        Responsive and interactive user interfaces using React.js,
        JavaScript, Tailwind CSS, and modern UI frameworks.
      </p>
      <button>Learn More</button>
    </div>

    <div className="card">
      <div className="icon">⚙️</div>
      <h3>Backend Development</h3>
      <p>
        Secure REST APIs and server-side applications with Node.js,
        Express.js, MongoDB, and PostgreSQL.
      </p>
      <button>Learn More</button>
    </div>

    <div className="card">
      <div className="icon">🚀</div>
      <h3>Full Stack Solutions</h3>
      <p>
        End-to-end web applications from planning and design to
        deployment and maintenance.
      </p>
      <button>Learn More</button>
    </div>
  </div>
</section>

      {/* WHY CHOOSE ME */}
      <section className="why">
        <h2>Why Choose Me?</h2>
        <div className="why-box">
          <p>✔ Fast Delivery</p>
          <p>✔ Clean & Modern Design</p>
          <p>✔ Affordable Price</p>
          <p>✔ Full Support</p>
        </div>
      </section>

   
      <section className="projects">
  <div className="projects-header">
    <span>My Work</span>
    <h2>Recent Projects</h2>
    <p>
      A selection of projects showcasing my skills in
      frontend development, backend engineering, and
      complete web solutions.
    </p>
  </div>

  <div className="project-grid">
    <div className="project-card">
      <div className="project-icon">
        <FaLaptopCode />
      </div>

      <h3>Business Website</h3>

      <p>
        Modern business website with responsive design,
        service pages, and contact integration.
      </p>

      <button>View Project</button>
    </div>

    <div className="project-card">
      <div className="project-icon">
        <FaUserTie />
      </div>

      <h3>Portfolio Website</h3>

      <p>
        Personal portfolio built with React featuring
        animations, projects, and contact sections.
      </p>

      <button>View Project</button>
    </div>

    <div className="project-card">
      <div className="project-icon">
        <FaShoppingCart />
      </div>

      <h3>E-Commerce UI</h3>

      <p>
        Modern shopping interface with product listings,
        filters, cart functionality, and responsive design.
      </p>

      <button>View Project</button>
    </div>
  </div>
</section>

      {/* FINAL CTA */}
      <section className="contact-cta">
        <h2>Let's Build Your Website</h2>
        <p>Ready to grow your business online?</p>
       <button className="cta-btn"
      onClick={() => navigate("/contact")}>
  Contact Me
</button>
      </section>

    </div>
  );
}

export default Home;