import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useForm } from "../hooks/useForm";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import FormStatus from "../components/FormStatus";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const { form, handleChange } = useForm({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const { status, submitting, setSubmitting, clearStatus, showError } =
    useAsyncStatus();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearStatus();
    setSubmitting(true);

    try {
      await signup(form);
      navigate("/");
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="login-page">
      <div className="login-container">

        <h1>Create Account</h1>

        <p>Join us and start learning today.</p>

        <FormStatus status={status} />

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password (min 6 characters)"
            value={form.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Creating Account..." : "Create Account"}
          </button>

        </form>

        <div className="login-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Signup;
