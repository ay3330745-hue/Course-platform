import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import courses from "../data/courses";
import { useAuth } from "../context/useAuth";
import api from "../utils/api";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import FormStatus from "../components/FormStatus";
import "./CourseDetails.css";

function CourseDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, token, user } = useAuth();

  const course = courses.find(
    (item) => item.slug === slug
  );

  const { status, submitting: processing, setSubmitting: setProcessing, clearStatus, showSuccess, showError } =
    useAsyncStatus();
  const [enrollment, setEnrollment] = useState(null);
  const [checkingStatus, setCheckingStatus] = useState(
    () => isAuthenticated && !!course
  );

  // On load, check whether the user is already enrolled in this course
  useEffect(() => {
    if (!isAuthenticated || !course) {
      return;
    }

    api
      .get("/enrollments/me", token)
      .then((data) => {
        const existing = data.enrollments.find(
          (e) => e.courseSlug === course.slug
        );
        if (existing) setEnrollment(existing);
      })
      .catch(() => {})
      .finally(() => setCheckingStatus(false));
  }, [isAuthenticated, token, course]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    clearStatus();
    setProcessing(true);

    try {
      const order = await api.post(
        "/payment/create-order",
        {
          courseSlug: course.slug,
          courseTitle: course.title,
          price: course.price,
        },
        token
      );

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Novanectar",
        description: course.title,
        prefill: {
          name: user?.name,
          email: user?.email,
          contact: user?.phone,
        },
        theme: { color: "#2563eb" },
        handler: async (response) => {
          try {
            const data = await api.post(
              "/payment/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                courseId: course.id,
                courseSlug: course.slug,
                courseTitle: course.title,
                price: course.price,
              },
              token
            );

            showSuccess(data.message);
            setEnrollment(data.enrollment);
          } catch (err) {
            showError(err.message);
          } finally {
            setProcessing(false);
          }
        },
        modal: {
          // User closed the checkout without paying
          ondismiss: () => setProcessing(false),
        },
      };

      if (!window.Razorpay) {
        throw new Error(
          "Payment SDK failed to load. Check your internet connection."
        );
      }

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", (resp) => {
        showError(resp.error?.description || "Payment failed. Please try again.");
        setProcessing(false);
      });

      rzp.open();
    } catch (err) {
      showError(err.message);
      setProcessing(false);
    }
  };

  if (!course) {
    return (
      
      <div className="details-container">
        <h1>Course Not Found 😔</h1>

        <Link to="/courses" className="back-btn">
          ← Back To Courses
        </Link>
      </div>
    );
  }

  return (
    <section className="details-container">
      {/* Left Side */}
      <div className="details-left">
        <img
          src={course.image}
          alt={course.title}
          className="details-image"
        />

        <span className="course-category">
          {course.category}
        </span>

        <h1>{course.title}</h1>

        <p className="description">
          {course.description}
        </p>

        <div className="course-info">
          <div>⭐ {course.rating}</div>

          <div>👨‍🎓 {course.students}</div>

          <div>⏱ {course.duration}</div>
        </div>

        <h2>What You'll Learn</h2>

        <div className="learn-grid">
          {course.learn.map((item, index) => (
            <div key={index} className="learn-card">
              ✅ {item}
            </div>
          ))}
        </div>

        <h2>Course Curriculum</h2>

        <div className="curriculum">
          {course.curriculum.map((item, index) => (
            <div className="module" key={index}>
              <h3>Module {index + 1}</h3>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side */}

      <div className="details-right">
        <div className="price-card">

          {enrollment ? (
            <div className="enrollment-details">
              <h2>You're Enrolled! ✅</h2>

              <div className="enrollment-row">
                <span>Course</span>
                <strong>{enrollment.courseTitle}</strong>
              </div>

              <div className="enrollment-row">
                <span>Amount Paid</span>
                <strong>₹{enrollment.amountPaid ?? enrollment.price}</strong>
              </div>

              {enrollment.razorpayPaymentId && (
                <div className="enrollment-row">
                  <span>Payment ID</span>
                  <strong className="mono">
                    {enrollment.razorpayPaymentId}
                  </strong>
                </div>
              )}

              <div className="enrollment-row">
                <span>Enrolled On</span>
                <strong>
                  {new Date(enrollment.createdAt).toLocaleDateString()}
                </strong>
              </div>

              <Link to="/my-enrollments" className="back-btn">
                View All My Enrollments
              </Link>
            </div>
          ) : (
            <>
              <h2>Course Fee</h2>

              <h1>₹{course.price}</h1>

              <del>₹{course.oldPrice}</del>

              <FormStatus status={status} />

              <button
                className="enroll-btn"
                onClick={handleEnroll}
                disabled={processing || checkingStatus}
              >
                {checkingStatus
                  ? "Checking..."
                  : processing
                  ? "Processing..."
                  : isAuthenticated
                  ? "Enroll Now"
                  : "Login To Enroll"}
              </button>
            </>
          )}

          <Link to="/courses" className="back-btn">
            ← Back To Courses
          </Link>

          <hr />

          <h3>Course Includes</h3>

          <ul>
            <li>✔ Live Classes</li>
            <li>✔ Recorded Videos</li>
            <li>✔ Notes & PDFs</li>
            <li>✔ Assignments</li>
            <li>✔ Live Projects</li>
            <li>✔ Internship Certificate</li>
            <li>✔ Placement Assistance</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CourseDetails;
