import "./InternshipHighlights.css";

const highlights = [
  {
    title: "Live Projects",
    desc: "Work on real industry-level projects."
  },
  {
    title: "Internship Certificate",
    desc: "Get verified certificate after completion."
  },
  {
    title: "Placement Assistance",
    desc: "Interview preparation & hiring support."
  },
  {
    title: "Flexible Learning",
    desc: "Attend classes from anywhere."
  }
];

function InternshipHighlights() {
  return (
    <section className="internship-highlights">
      <h2>Why Choose Our Internship?</h2>

      <div className="highlight-grid">
        {highlights.map((item, index) => (
          <div className="highlight-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default InternshipHighlights;