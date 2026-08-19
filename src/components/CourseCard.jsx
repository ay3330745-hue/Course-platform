import "./CourseCard.css";
import { Link } from "react-router-dom";

function CourseCard({ course }) {
  return (
    <div className="course-card">

      <div className="image-box">
        <img src={course.image} alt={course.title} />

        <span className="category">
          {course.category}
        </span>
      </div>

      <div className="card-body">

        <div className="top-info">
          <span>⏱ {course.duration}</span>
          <span>⭐ {course.rating}</span>
        </div>

        <h3>{course.title}</h3>

        <p>{course.description}</p>

        <div className="students">
          👨‍🎓 {course.students} Students
        </div>

        <div className="price">
          <h2>₹{course.price}</h2>
          <del>₹{course.oldPrice}</del>
        </div>

        <div className="btn-group">

          <Link
            to={`/courses/${course.slug}`}
            className="details-btn"
          >
            View Details
          </Link>

          <Link
            to={`/courses/${course.slug}`}
            className="enroll-btn"
          >
            Enroll Now
          </Link>

        </div>

      </div>

    </div>
  );
}

export default CourseCard;