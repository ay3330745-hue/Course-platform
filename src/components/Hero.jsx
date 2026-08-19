import { Link } from "react-router-dom";
import api from "../utils/api";
import { useForm } from "../hooks/useForm";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import FormStatus from "./FormStatus";
import "./Hero.css";

function Hero() {
  const { form, handleChange, resetForm } = useForm({
    name: "",
    phone: "",
    email: "",
  });
  const { status, submitting, setSubmitting, clearStatus, showSuccess, showError } =
    useAsyncStatus();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearStatus();
    setSubmitting(true);

    try {
      const data = await api.post("/enquiry", form);
      showSuccess(data.message);
      resetForm();
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="hero-container">

        {/* Left Side */}
        <div className="hero-left">

          <h1>
            Empower adult learners
            <br />
            with <span>In-Demand Skills</span>
            <br />
            for tomorrow's jobs
          </h1>

          <p>
            Our platform makes education flexible and convenient,
            so you can achieve your goals wherever and whenever you choose.
          </p>

          <Link to="/courses" className="hero-btn">
            Enroll now for courses
          </Link>

        </div>

        {/* Right Side */}
        <div className="hero-right">

          <form className="enquiry-box" onSubmit={handleSubmit}>

            <h2>Enquiry Form</h2>

            <FormStatus status={status} />

            <label>Your Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <label>Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit"}
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Hero;
