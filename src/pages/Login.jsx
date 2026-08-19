import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { useForm } from "../hooks/useForm";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import FormStatus from "../components/FormStatus";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const { form, handleChange } = useForm({ email: "", password: "" });
  const { status, submitting, setSubmitting, clearStatus, showError } =
    useAsyncStatus();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearStatus();
    setSubmitting(true);

    try {
      await login(form.email, form.password);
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

        <h1>Welcome Back 👋</h1>

        <p>Login to continue your learning journey.</p>

        <FormStatus status={status} />

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Logging In..." : "Login"}
          </button>

        </form>

        <div className="login-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/signup">Sign Up</Link>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Login;
