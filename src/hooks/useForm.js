import { useState } from "react";

// Every form in this app (Login, Signup, Contact, InternshipForm, Hero's
// enquiry form) had its own copy of this exact pattern:
//   const [form, setForm] = useState(initialValues);
//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
// This hook is that pattern, written once.
export function useForm(initialValues) {
  const [form, setForm] = useState(initialValues);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const resetForm = () => setForm(initialValues);

  return { form, setForm, handleChange, resetForm };
}

export default useForm;
