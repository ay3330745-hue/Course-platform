import { useState } from "react";
import "./InternshipForm.css";
import internships from "../data/internships";
import api from "../utils/api";
import { useForm } from "../hooks/useForm";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import FormStatus from "./FormStatus";

function InternshipForm({ mode, preselected }) {

  const options = internships.filter(
    (item) => !mode || item.mode === mode || item.mode === "Both"
  );

  const { form, setForm, handleChange, resetForm } = useForm({
    name: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    year: "",
    internshipSlug: "",
    message: "",
  });
  const { status, submitting, setSubmitting, clearStatus, showSuccess, showError } =
    useAsyncStatus();

  // When a "Register Now" card is clicked elsewhere on the page, pre-select
  // that internship here. preselected carries a fresh `key` on every click
  // (even re-clicks of the same card), so comparing against the last-applied
  // key lets us adjust state during render instead of in an effect - this is
  // React's recommended pattern for "adjust state when a prop changes".
  const [lastAppliedKey, setLastAppliedKey] = useState(null);

  if (preselected && preselected.key !== lastAppliedKey) {
    setLastAppliedKey(preselected.key);
    setForm((prev) => ({ ...prev, internshipSlug: preselected.slug }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearStatus();

    const selected = internships.find(
      (item) => item.slug === form.internshipSlug
    );

    if (!selected) {
      showError("Please select an internship.");
      return;
    }

    setSubmitting(true);

    try {
      const data = await api.post("/applications", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        college: form.college,
        branch: form.branch,
        year: form.year,
        internshipTitle: selected.title,
        internshipSlug: selected.slug,
        mode: selected.mode,
        message: form.message,
      });

      showSuccess(data.message);
      resetForm();
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="intern-form-section" id="internship-apply-form">

      <h2>Apply For Internship</h2>
      <p>Fill the form and our team will contact you shortly.</p>

      <FormStatus status={status} />

      <form className="intern-form" onSubmit={handleSubmit}>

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
          type="text"
          name="college"
          placeholder="College Name"
          value={form.college}
          onChange={handleChange}
        />

        <input
          type="text"
          name="branch"
          placeholder="Branch"
          value={form.branch}
          onChange={handleChange}
        />

        <select name="year" value={form.year} onChange={handleChange}>
          <option value="">Select Year</option>
          <option>1st Year</option>
          <option>2nd Year</option>
          <option>3rd Year</option>
          <option>4th Year</option>
        </select>

        <select
          name="internshipSlug"
          value={form.internshipSlug}
          onChange={handleChange}
          required
        >
          <option value="">Select Internship</option>
          {options.map((item) => (
            <option key={item.id} value={item.slug}>
              {item.title}
            </option>
          ))}
        </select>

        <textarea
          rows="5"
          name="message"
          placeholder="Write Your Message..."
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <button type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Apply Now"}
        </button>

      </form>

    </section>
  );
}

export default InternshipForm;
