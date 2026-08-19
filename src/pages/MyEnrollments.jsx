import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import api from "../utils/api";
import courses from "../data/courses";
import "./MyEnrollments.css";

function MyEnrollments() {
  const { isAuthenticated, token } = useAuth();
  const navigate = useNavigate();

  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    api
      .get("/enrollments/me", token)
      .then((data) => setEnrollments(data.enrollments))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [isAuthenticated, token, navigate]);

  const findCourseImage = (slug) =>
    courses.find((c) => c.slug === slug)?.image || "/course2.webp";

  if (loading) {
    return (
      <section className="my-enrollments">
        <p className="status-text">Loading your enrollments...</p>
      </section>
    );
  }

  return (
    <section className="my-enrollments">

      <h1>My Enrollments</h1>
      <p className="subtitle">Courses you've enrolled in and their details.</p>

      {error && <p className="form-status error">{error}</p>}

      {!error && enrollments.length === 0 && (
        <div className="empty-state">
          <p>You haven't enrolled in any course yet.</p>
          <Link to="/courses" className="browse-btn">
            Browse Courses
          </Link>
        </div>
      )}

      <div className="enrollment-grid">
        {enrollments.map((item) => (
          <div className="enrollment-card" key={item._id}>

            <img src={findCourseImage(item.courseSlug)} alt={item.courseTitle} />

            <div className="enrollment-card-body">
              <h3>{item.courseTitle}</h3>

              <div className="row">
                <span>Amount Paid</span>
                <strong>₹{item.amountPaid ?? item.price}</strong>
              </div>

              <div className="row">
                <span>Status</span>
                <strong className="badge">{item.status}</strong>
              </div>

              {item.razorpayPaymentId && (
                <div className="row">
                  <span>Payment ID</span>
                  <strong className="mono">{item.razorpayPaymentId}</strong>
                </div>
              )}

              <div className="row">
                <span>Enrolled On</span>
                <strong>
                  {new Date(item.createdAt).toLocaleDateString()}
                </strong>
              </div>

              <Link to={`/courses/${item.courseSlug}`} className="view-course-btn">
                View Course
              </Link>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default MyEnrollments;
