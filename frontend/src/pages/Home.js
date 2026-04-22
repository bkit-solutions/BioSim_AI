import { Link } from "react-router-dom";
import { useState } from "react";

export default function Home() {

  const [showVideo, setShowVideo] = useState(false);

  return (

    <div className="home-page">

      {/* HERO */}
      <section className="hero">

        <div className="hero-content">

          <span className="badge">
            MRIPS Virtual Learning Platform
          </span>

          <h1>
            Experience Human Anatomy Like Never Before
            <span className="gradient-text">
              Interactive. Intelligent. Immersive.
            </span>
          </h1>

          <p className="hero-description">
            MRIPS BioSim transforms traditional anatomy education into an
            interactive digital experience using 3D simulation, virtual labs,
            and AI-guided explanations designed for pharmacy students.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => setShowVideo(true)}
            >
              ▶ Explore Anatomy
            </button>

            <Link to="/lab">
              <button className="secondary-btn">
                Open Virtual Lab
              </button>
            </Link>

          </div>

        </div>


        {/* HERO VIDEO PREVIEW */}
        <div className="hero-video">

          <video
            autoPlay
            loop
            muted
            playsInline
            className="hero-video-element"
          >
            <source src="/hero-video.mp4" type="video/mp4"/>
          </video>

        </div>

      </section>


      {/* VIDEO MODAL */}
      {showVideo && (

        <div className="video-modal">

          <div className="video-modal-content">

            <button
              className="video-close"
              onClick={() => setShowVideo(false)}
            >
              ✕
            </button>

            <video
              src="/hero-video.mp4"
              controls
              autoPlay
              className="video-player"
            />

          </div>

        </div>

      )}


      {/* TRUST STATS */}
      <section className="stats">

        <Stat number="25+" label="Interactive Anatomy Models"/>
        <Stat number="40+" label="Virtual Experiments"/>
        <Stat number="1000+" label="Students Empowered"/>
        <Stat number="AI" label="Guided Learning Assistant"/>

      </section>


      {/* PLATFORM OVERVIEW */}
      <section className="section">

        <div className="section-header">

          <h2>
            A Complete Digital Anatomy Learning Ecosystem
          </h2>

          <p className="section-subtitle">
            Combining simulation, AI, and visualization into one powerful platform.
          </p>

        </div>

        <div className="features-grid">

          <Feature
            icon="🧠"
            title="Interactive 3D Anatomy"
            desc="Explore organs and systems through immersive visualization."
          />

          <Feature
            icon="🤖"
            title="AI-Powered Explanations"
            desc="Understand complex medical concepts instantly."
          />

          <Feature
            icon="🧪"
            title="Virtual Laboratory"
            desc="Perform guided experiments safely in digital environment."
          />

          <Feature
            icon="📘"
            title="Pharmacy Curriculum Aligned"
            desc="Built specifically for BP101T and pharmacy education."
          />

          <Feature
            icon="⚡"
            title="Instant Feedback"
            desc="Get real-time responses during simulations."
          />

          <Feature
            icon="🌐"
            title="Accessible Anywhere"
            desc="Learn anytime using modern web-based platform."
          />

        </div>

      </section>


      {/* WORKFLOW */}
      <section className="section alt">

        <div className="section-header">

          <h2>How Students Learn Using MRIPS BioSim</h2>

        </div>

        <div className="timeline">

          <Step
            number="1"
            title="Visualize"
            desc="Observe anatomy structures interactively."
          />

          <Step
            number="2"
            title="Understand"
            desc="Learn concepts using AI explanations."
          />

          <Step
            number="3"
            title="Practice"
            desc="Perform experiments in virtual lab."
          />

          <Step
            number="4"
            title="Master"
            desc="Build deep medical understanding."
          />

        </div>

      </section>


      {/* CTA */}
      <section className="cta">

        <h2>
          Transform Your Anatomy Learning Experience
        </h2>

        <p>
          Join the next generation of pharmacy students using simulation-based learning.
        </p>

        <Link to="/lab">

          <button className="cta-btn">
            Start Virtual Lab
          </button>

        </Link>

      </section>


      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-grid">

          <div>

            <h3>
              MRIPS <span>BioSim</span>
            </h3>

            <p>
              Advanced virtual simulation platform for pharmacy education.
            </p>

          </div>

          <div>

            <h4>Modules</h4>

            <p>Anatomy Simulation</p>
            <p>Virtual Laboratory</p>
            <p>AI Assistant</p>

          </div>

          <div>

            <h4>Institution</h4>

            <p>MRIPS</p>
            <p>Pharmacy Department</p>
            <p>Simulation Education</p>

          </div>

        </div>

        <div className="footer-bottom">

          © 2026 MRIPS BioSim Platform

        </div>

      </footer>

    </div>
  );
}


/* COMPONENTS */

function Feature({ icon, title, desc }) {

  return (

    <div className="feature-card">

      <div className="icon">{icon}</div>

      <h3>{title}</h3>

      <p>{desc}</p>

    </div>

  );

}


function Stat({ number, label }) {

  return (

    <div className="stat">

      <h2>{number}</h2>

      <p>{label}</p>

    </div>

  );

}


function Step({ number, title, desc }) {

  return (

    <div className="timeline-item">

      <div className="timeline-number">
        {number}
      </div>

      <div>

        <h3>{title}</h3>

        <p>{desc}</p>

      </div>

    </div>

  );

}