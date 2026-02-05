import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiExternalLink } from "react-icons/fi";
import { FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import "./Footerr.css";

function Footerr() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    // placeholder action - wire to API as needed
    setSubscribed(true);
    setTimeout(() => setEmail(""), 300);
  };

  return (
    <footer className="app-footer fade-up" aria-labelledby="footer-heading">
      <div className="footer-inner container">
        <div className="footer-brand">
          <div className="brand-mark">US</div>
          <div>
            <h4 id="footer-heading">UrbanSeva</h4>
            <p className="muted">
              Civic issue reporting & public service dashboard
            </p>
            <div className="socials">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-col">
          <h5>Quick Links</h5>
          <ul>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
            <li>
              <NavLink to="/CitizenDashboard">Dashboard</NavLink>
            </li>
            <li>
              <NavLink to="/report">Report an Issue</NavLink>
            </li>
            <li>
              <NavLink to="/map">Live Map</NavLink>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Contact</h5>
          <ul>
            <li>
              <FiMail />{" "}
              <a href="mailto:support@urbanseva.gov">support@urbanseva.gov</a>
            </li>
            <li>
              <FiPhone /> <a href="tel:+911234567890">+91 12345 67890</a>
            </li>
            <li>
              <FiMapPin /> City Municipal Office, Sector 1
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Government</h5>
          <ul>
            <li>
              <a
                href="https://example.gov/city"
                target="_blank"
                rel="noopener noreferrer"
              >
                City Government <FiExternalLink />
              </a>
            </li>
            <li>
              <a
                href="https://example.gov/traffic"
                target="_blank"
                rel="noopener noreferrer"
              >
                Traffic Department <FiExternalLink />
              </a>
            </li>
            <li>
              <a
                href="https://example.gov/sanitation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sanitation Department <FiExternalLink />
              </a>
            </li>
            <li>
              <a
                href="https://example.gov/electricity"
                target="_blank"
                rel="noopener noreferrer"
              >
                Electricity Board <FiExternalLink />
              </a>
            </li>
          </ul>

          <form
            className="newsletter"
            onSubmit={handleSubscribe}
            aria-label="Subscribe to updates"
          >
            <label htmlFor="footer-email" className="sr-only">
              Email
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn-sub" type="submit">
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="bottom-left">
          <small>
            © {new Date().getFullYear()} UrbanSeva — Built for citizens
          </small>
        </div>
        <div className="bottom-right muted">Made with ♥ by UrbanSeva team</div>
      </div>
    </footer>
  );
}

export default Footerr;
