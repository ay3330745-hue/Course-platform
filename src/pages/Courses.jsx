import { useState } from "react";
import CourseCard from "../components/CourseCard";
import  courses  from "../data/courses";
import "./Courses.css";

function Courses() {
  const [search, setSearch] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="courses-section">
      <div className="section-title">
        <h2>Explore Our Courses</h2>
        <p>
          Learn the latest AI, Technical and Non Technical skills from industry
          experts.
        </p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search Courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="course-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))
        ) : (
          <h2 className="no-course">
            No Course Found 😔
          </h2>
        )}
      </div>
    </section>
  );
}

export default Courses;