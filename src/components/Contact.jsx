import api from "../utils/api";
import { useForm } from "../hooks/useForm";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import FormStatus from "./FormStatus";
import "./Contact.css";

function Contact() {
  const { form, handleChange, resetForm } = useForm({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { status, submitting, setSubmitting, clearStatus, showSuccess, showError } =
    useAsyncStatus();

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearStatus();
    setSubmitting(true);

    try {
      const data = await api.post("/contact", form);
      showSuccess(data.message);
      resetForm();
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-container">

        <h1>Contact Us</h1>

        <p className="contact-subtitle">
          We'd love to hear from you. Fill out the form below or contact us
          directly.
        </p>

        <div className="contact-content">

          {/* Left Side */}
          <div className="contact-info">

            <div className="info-box">
              <h3>📍 Address</h3>
              <p>
                Novanectar Services Pvt. Ltd.<br />
                Dehradun, Uttarakhand, India
              </p>
            </div>

            <div className="info-box">
              <h3>📞 Phone</h3>
              <p>+91 9876543210</p>
            </div>

            <div className="info-box">
              <h3>📧 Email</h3>
              <p>support@novanectar.co.in</p>
            </div>

            <div className="info-box">
              <h3>🕒 Working Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>

          </div>

          {/* Right Side */}
          <div className="contact-form">

            <FormStatus status={status} />

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
