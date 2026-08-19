import "./WhyChoose.css";

const features = [
  {
    icon: "👨‍🏫",
    title: "Expert Mentors",
    description:
      "Learn directly from experienced industry professionals."
  },

  {
    icon: "💼",
    title: "Live Projects",
    description:
      "Work on real-world projects to build your portfolio."
  },

  {
    icon: "🎓",
    title: "Industry Certificate",
    description:
      "Receive a verified certificate after successful completion."
  },

  {
    icon: "📈",
    title: "Placement Assistance",
    description:
      "Resume building, interview preparation and job support."
  },

  {
    icon: "🧑‍💻",
    title: "Hands-on Learning",
    description:
      "Practical assignments with every module."
  },

  {
    icon: "♾️",
    title: "Lifetime Access",
    description:
      "Access course materials anytime, anywhere."
  }
];

function WhyChoose() {
  return (
    <section className="why-section"
     data-aos="fade-up">

      <div className="why-heading">

        <h2>Why Choose NovaNectar?</h2>

        <p>
          Learn smarter with industry experts and practical training.
        </p>

      </div>

      <div className="why-grid">

        {features.map((item, index) => (

          <div
            className="why-card"
            key={index}
            data-aos="flip-left"
            data-aos-delay={index * 100}
          >

            <div className="icon">

              {item.icon}

            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WhyChoose;