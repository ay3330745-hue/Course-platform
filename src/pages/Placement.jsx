import "./Placement.css";

function Placement() {
  return (
    <section className="placement-page">
      <div className="placement-container">

        <h1>Placement Assistance</h1>

        <p className="placement-text">
          We help our students prepare for interviews, build strong resumes,
          work on live projects, and connect with hiring companies through our
          placement assistance program.
        </p>

        <div className="placement-stats">

          <div className="stat-card">
            <h2>5000+</h2>
            <p>Students Trained</p>
          </div>

          <div className="stat-card">
            <h2>1000+</h2>
            <p>Placements</p>
          </div>

          <div className="stat-card">
            <h2>150+</h2>
            <p>Hiring Partners</p>
          </div>

          <div className="stat-card">
            <h2>95%</h2>
            <p>Success Rate</p>
          </div>

        </div>

        <div className="placement-features">

          <div className="feature-card">
            <h3>📄 Resume Building</h3>
            <p>Create an ATS-friendly professional resume.</p>
          </div>

          <div className="feature-card">
            <h3>💼 Mock Interviews</h3>
            <p>Practice HR and technical interviews with experts.</p>
          </div>

          <div className="feature-card">
            <h3>💻 Live Projects</h3>
            <p>Gain practical experience through industry-level projects.</p>
          </div>

          <div className="feature-card">
            <h3>🤝 Placement Support</h3>
            <p>Get interview opportunities from our hiring partners.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Placement;