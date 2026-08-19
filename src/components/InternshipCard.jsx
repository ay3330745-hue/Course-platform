import "./Internship.css";

function InternshipCard({ internship, onRegister }) {

  const handleRegister = () => {
    onRegister?.(internship.slug);

    document
      .getElementById("internship-apply-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="internship-card">

      <img
        src={internship.image}
        alt={internship.title}
      />

      <div className="internship-body">

        <span className="badge">
          {internship.category}
        </span>

        <h3>{internship.title}</h3>

        <p>{internship.description}</p>

        <div className="internship-info">

          <span>⏱ {internship.duration}</span>

          <span>{internship.mode}</span>

        </div>

        <button className="register-btn" onClick={handleRegister}>
          Register Now
        </button>

      </div>

    </div>
  );
}

export default InternshipCard;