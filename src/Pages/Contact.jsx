import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "../index.css";

function Contact() {
  return (
    <section className="contact">
      <div className="contact-header">
        <span>Get In Touch</span>
        <h2>Let's Work Together</h2>
        <p>
          Have a project in mind or need a developer for your team?
          Feel free to contact me.
        </p>
      </div>

      <div className="contact-container">
        
        {/* Left Side */}
        <div className="contact-info">
          <h3>Contact Information</h3>

          <div className="info-box">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>Saquibali297@gmail.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>Gorakhpur , India</p>
            </div>
          </div>

          <div className="socials">
            <a href="#"><FaGithub /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>

        {/* Right Side */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Subject" />

          <textarea
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;