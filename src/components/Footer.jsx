import "./Footer.css";
import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-col logo-col">

          <img src="/navlogo.png" alt="Logo" />

          <p>
            NovaNectar is a prominent provider of training
            and solutions, offering courses in areas such as
            MEAN Full-Stack Development, MERN Full-Stack
            Development, Data Analytics, Graphic Design,
            as well as web development technologies like
            Python, C/C++, and Java.
          </p>

        </div>

        {/* Pages */}

        <div className="footer-col">

          <h3>Pages</h3>

          <ul>
            <li>Privacy Policy</li>
            <li>Terms and Conditions</li>
            <li>Blog</li>
            <li>News</li>
            <li>Event</li>
          </ul>

        </div>

        {/* Contact */}

        <div className="footer-col">

          <h3>Contact Us</h3>

          <p>Whatsapp: 8979891705</p>

          <p>
            Location: GMS Road Dehradun,
            Uttarakhand, India
          </p>

          <p>Email: internship@novanectar.co.in</p>

          <p>Email: edu@novanectar.co.in</p>

        </div>

        {/* Social */}

        <div className="footer-col">

          <h3>Social Network</h3>

          <div className="social-links">

            <a
              href="https://in.linkedin.com/company/novanectar"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin /> LinkedIn
            </a>

            <a
              href="https://www.instagram.com/novanectar_services_pvt.ltd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram /> Instagram
            </a>

            <a
              href="https://www.facebook.com/p/Novanectar-Services-Pvt-Ltd-61565824312345/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook /> Facebook
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;