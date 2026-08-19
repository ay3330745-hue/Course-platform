import "./Stats.css";

const stats = [
  {
    number: "10K+",
    title: "Students Enrolled",
    icon: "🎓",
  },
  {
    number: "50+",
    title: "Professional Courses",
    icon: "📚",
  },
  {
    number: "5000+",
    title: "Placements",
    icon: "💼",
  },
  {
    number: "4.9★",
    title: "Average Rating",
    icon: "⭐",
  },
];

function Stats() {
  return (
    <section className="stats">

      <div className="stats-container">

        {stats.map((item, index) => (
          <div
            className="stat-card"
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <div className="stat-icon">
              {item.icon}
            </div>

            <h2>{item.number}</h2>

            <p>{item.title}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Stats;