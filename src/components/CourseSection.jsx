import { useState } from "react";
import CourseCard from "./CourseCard";
import courses from "../data/courses";
import "./CourseSection.css";

function CourseSection() {

  const [category, setCategory] = useState("All");

  const filteredCourses =
    category === "All"
      ? courses
      : courses.filter(
          (course) => course.category === category
        );

  return (
    <section className="courses-section">

      <div className="section-title">
        <h2>Explore Our Courses</h2>
        <p>
          Learn AI, Technical and Non Technical Skills
        </p>
      </div>

      {/* Filter Buttons */}

      <div className="filter-buttons">

        <button
          className={category === "All" ? "active" : ""}
          onClick={() => setCategory("All")}
        >
          All Courses
        </button>

        <button
          className={category === "AI Tools" ? "active" : ""}
          onClick={() => setCategory("AI Tools")}
        >
          AI Tools
        </button>

        <button
          className={category === "Technical" ? "active" : ""}
          onClick={() => setCategory("Technical")}
        >
          Technical
        </button>

        <button
          className={category === "Non Technical" ? "active" : ""}
          onClick={() => setCategory("Non Technical")}
        >
          Non Technical
        </button>

      </div>

      <div className="course-grid">

        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}

      </div>

    </section>
  );
}

export default CourseSection;