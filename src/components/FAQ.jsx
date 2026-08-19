import { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const faqs = [
    {
      question: "Do I get a certificate after completing the course?",
      answer:
        "Yes, you will receive a verified course completion certificate after successfully completing the course."
    },
    {
      question: "Are the classes live or recorded?",
      answer:
        "We provide live classes along with recorded sessions so you can learn at your own pace."
    },
    {
      question: "Do you provide placement assistance?",
      answer:
        "Yes, we provide resume building, mock interviews, internship opportunities, and placement assistance."
    },
    {
      question: "Can beginners join these courses?",
      answer:
        "Absolutely! Our courses are designed for beginners as well as experienced learners."
    },
    {
      question: "How can I enroll in a course?",
      answer:
        "Simply click the Enroll Now button on the course page and complete the registration process."
    }
  ];

  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-page">
      <div className="faq-container">

        <h1>Frequently Asked Questions</h1>

        <p className="faq-subtitle">
          Find answers to the most common questions about our courses and internships.
        </p>

        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <h3>{faq.question}</h3>
              <span>{active === index ? "−" : "+"}</span>
            </div>

            {active === index && (
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            )}

          </div>
        ))}

      </div>
    </section>
  );
}

export default FAQ;