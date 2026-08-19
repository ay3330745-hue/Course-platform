import "./Journey.css";

const steps = [
  {
    number: "01",
    title: "Choose Your Course",
    description:
      "Select the AI, Technical or Non-Technical course that matches your career goals."
  },
  {
    number: "02",
    title: "Enroll & Register",
    description:
      "Complete your registration and get instant access to your learning dashboard."
  },
  {
    number: "03",
    title: "Learn with Experts",
    description:
      "Attend live classes, complete assignments and build real-world projects."
  },
  {
    number: "04",
    title: "Earn Certificate",
    description:
      "Receive an industry-recognized certificate after completing the course."
  },
  {
    number: "05",
    title: "Placement Support",
    description:
      "Get resume building, interview preparation and placement assistance."
  }
];

function Journey() {
  return (
    <section className="journey-section">

      <div className="journey-heading">

        <h2>Your Learning Journey</h2>

        <p>
          Follow these simple steps to start your career with NovaNectar.
        </p>

      </div>

      <div className="journey-container">

        {steps.map((step, index) => (

          <div className="journey-card" key={index}
          data-aos="fade-right"
          data-aos-delay={index * 150}>

            <div className="step-number">
              {step.number}
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Journey;