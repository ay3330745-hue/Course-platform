import "./Testimonials.css";

function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      course: "MERN Stack",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Excellent learning experience. The trainers explained every topic with practical projects and helped me become job-ready."
    },
    {
      id: 2,
      name: "Priya Verma",
      course: "Digital Marketing",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "The course was well structured and the live sessions were very interactive. I learned SEO, Ads and Analytics from scratch."
    },
    {
      id: 3,
      name: "Aman Singh",
      course: "Java Full Stack",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "The internship and placement support were very helpful. I gained confidence through mock interviews."
    },
    {
      id: 4,
      name: "Neha Gupta",
      course: "ChatGPT Mastery",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Amazing AI course with real-world examples. Prompt engineering was explained very clearly."
    }
  ];

  return (
    <section className="testimonial-page">
      <div className="testimonial-container">

        <h1>Student Testimonials</h1>

        <p className="testimonial-subtitle">
          Hear what our students say about their learning experience.
        </p>

        <div className="testimonial-grid">
          {reviews.map((item) => (
            <div className="testimonial-card" key={item.id}>

              <div className="profile">
                <div className="avatar">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3>{item.name}</h3>
                  <p>{item.course}</p>
                </div>
              </div>

              <div className="rating">
                {item.rating}
              </div>

              <p className="review">
                "{item.review}"
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;