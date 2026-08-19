import "./About.css";

const stats = [
  {
    number: "75M+",
    title: "Learners"
  },
  {
    number: "75K+",
    title: "Courses Completed"
  },
  {
    number: "20+",
    title: "Countries"
  },
  {
    number: "1B+",
    title: "Learning Minutes"
  },
  {
    number: "75+",
    title: "Industry Trainers"
  },
  {
    number: "30+",
    title: "Hiring Partners"
  }
];

function Impact() {
  return (
    <section className="impact-section">

      <div className="impact-heading">

        <h2>Creating Impact Around The World</h2>

        <p>
          Every learner, every course and every placement reflects our mission
          to create skilled professionals ready for the future.
        </p>

      </div>

      <div className="impact-grid">

        {stats.map((item, index) => (
          <div className="impact-card" key={index}>

            <h3>{item.number}</h3>

            <p>{item.title}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Impact;