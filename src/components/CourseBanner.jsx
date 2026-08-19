import "./CourseBanner.css";

function CourseBanner({ course }) {
  return (
    <section className="course-banner">
      <div className="banner-content">

        <div className="banner-left">
          <span className="course-tag">
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <p>{course.description}</p>

          <div className="banner-info">
            <span>⭐ {course.rating}</span>
            <span>👨‍🎓 {course.students}</span>
            <span>⏱ {course.duration}</span>
          </div>

          <button className="banner-btn">
            Enroll Now
          </button>
        </div>

        <div className="banner-right">
          <img
            src={course.image}
            alt={course.title}
          />
        </div>

      </div>
    </section>
  );
}

export default CourseBanner;