import "../index.css";

function HireMe() {
  return (
    <div className="hire-container">
      <div className="hire-card">
        <h1>Contact Me</h1>

        <p>
          Looking for a React.js, MERN Stack, or Full Stack Developer?
          I'd be happy to discuss your project.
        </p>

        <div className="contact-details">
          <p>
            📧 <strong>Email:</strong> Saquibali297@gmail.com
          </p>

          <p>
            📱 <strong>Phone:</strong> +91 XXXXX XXXXX
          </p>

          <p>
             <strong>Location:</strong> Gorakhpur, India
          </p>
        </div>

        <a
          href="mailto:Saquibali297@gmail.com"
          className="hire-btn"
        >
          Contact via Email
        </a>
      </div>
    </div>
  );
}

export default HireMe;