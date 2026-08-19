import "./InternshipHero.css";

function InternshipHero({
  mode = "Online",
  title = "Want to kick start your Journey?",
  subtitle = "You are on the right track."
}) {
  return (
    <section className="internship-hero">

      <div className="internship-overlay"></div>

      <div className="internship-container">

        {/* Left */}

        <div className="internship-left">

          <span className="internship-tag">
            {mode} Internship Program
          </span>

          <h1>
            {title}
            <br />
            <span>{subtitle}</span>
          </h1>

          <p>
            Learn from industry experts through live projects,
            mentorship, internship certification and placement
            assistance. Build real-world experience while
            working on practical assignments.
          </p>

          <button
            className="apply-btn"
            onClick={() =>
              document
                .getElementById("internship-apply-form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Apply Now
          </button>

        </div>

        {/* Right */}

        <div className="internship-right">

          <div className="stat-box">
            <h2>10K+</h2>
            <p>Enrolled Students</p>
          </div>

          <div className="stat-box">
            <h2>6K+</h2>
            <p>Certified Students</p>
          </div>

          <div className="stat-box">
            <h2>40+</h2>
            <p>Internship Domains</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default InternshipHero;