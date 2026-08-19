import { useState } from "react";

// Pairs with FormStatus.jsx. Every submit-something component (Login,
// Signup, Contact, InternshipForm, Hero's enquiry box, CourseDetails'
// enroll button) had its own copy of:
//   const [status, setStatus] = useState({ type: "", text: "" });
//   const [submitting, setSubmitting] = useState(false);
// plus the same clear/success/error setState calls around each API call.
export function useAsyncStatus() {
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const clearStatus = () => setStatus({ type: "", text: "" });
  const showSuccess = (text) => setStatus({ type: "success", text });
  const showError = (text) => setStatus({ type: "error", text });

  return {
    status,
    submitting,
    setSubmitting,
    clearStatus,
    showSuccess,
    showError,
  };
}

export default useAsyncStatus;
