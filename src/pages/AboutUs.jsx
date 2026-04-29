import React from 'react';
import './AboutUs.css';
import mahendra from "../assets/Mahendrasing.jpg";
import sarvesh from "../assets/Sarvesh.jpeg";
import prajwal from "../assets/prajwal.jpeg";
import aditya from "../assets/aditya.png";

function AboutUs() {
  return (
    <div className="about-container">
      <div className="about-banner">
        <h1>Making Cities Smarter, One Complaint at a Time</h1>
      </div>

      <div className="about-content">
        <section className="about-section introduction">
          <h2>Introduction</h2>
          <p>
            The Smart Complaint and Civic Issue Management System helps citizens report civic issues like potholes, garbage, water leakage, and streetlight problems, connecting them directly with authorities for quick and efficient resolution.
          </p>
        </section>

        <section className="about-section objective">
          <h2>Objective</h2>
          <p>
            Our purpose is to improve communication between citizens and the government, reduce manual work, and increase transparency in handling public complaints.
          </p>
        </section>

        <section className="about-section cards-section">
          <div className="about-card features">
            <h2>Key Features</h2>
            <ul>
              <li>Online complaint registration</li>
              <li>Complaint status tracking</li>
              <li>Category-based issue reporting</li>
              <li>Admin dashboard for managing complaints</li>
              <li>Notifications and updates</li>
            </ul>
          </div>

          <div className="about-card users">
            <h2>Users</h2>
            <div className="user-types">
              <div>
                <strong>Citizens</strong>
                <p>To register and track complaints</p>
              </div>
              <div>
                <strong>Admin / Authorities</strong>
                <p>To manage and resolve complaints</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section benefits">
          <h2>Benefits</h2>
          <div className="benefit-items">
            <span>⏳ Time-saving</span>
            <span>⚡ Efficiency</span>
            <span>🔍 Transparency</span>
            <span>🏙️ Better City Management</span>
          </div>
        </section>

        <section className="about-section technologies">
          <h2>Technologies Used</h2>
          <div className="tech-tags">
            <span className="tag html">HTML</span>
            <span className="tag css">CSS</span>
            <span className="tag js">JavaScript</span>
            <span className="tag react">React</span>
            <span className="tag node">Node.js</span>
            <span className="tag mongo">MongoDB</span>
          </div>
        </section>

        <section className="about-section developer">
          <h2>Developer Information</h2>

          <div className="dev-info">

            <div className="dev-img-txt">
              <div className="dev-img">
                <img src={prajwal} alt="Mahendrasing" />
              </div>
              <p>Prajwal Shingare</p>
              <p>SEFCOF70</p>
            </div>

            <div className="dev-img-txt">
              <div className="dev-img">
                <img src={sarvesh} alt="Mahendrasing" />
              </div>
              <p>Sarvesh Chaudhari</p>
              <p>SEFCOF71</p>
            </div>

            <div className="dev-img-txt">
              <div className="dev-img">
                <img src={aditya} alt="Mahendrasing" />
              </div>
              <p>Aditya Dandwate</p>
              <p>SEFCOF72</p>
            </div>

            <div className="dev-img-txt">
              <div className="dev-img">
                <img src={mahendra} alt="Mahendrasing" />
              </div>
              <p>Mahendrasing Chaudhari</p>
              <p>SEFCOF73</p>
            </div>



            {/* <p><strong>Name:</strong> Mahendrasing Chaudhari</p>
            <p><strong>Course:</strong> Diploma in Computer Engineering</p>
            <p><strong>Project Type:</strong> Academic Project</p> */}
          </div>
        </section>

        <section className="about-section future-scope">
          <h2>Future Scope</h2>
          <ul>
            <li>Mobile app development</li>
            <li>GPS-based tracking</li>
            <li>AI-based issue detection</li>
            <li>Real-time notifications</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export default AboutUs;
