import { useState } from "react";
import InternshipHero from "../components/InternshipHero";
import InternshipSection from "../components/InternshipSection";
import Footer from "../components/Footer";
import InternshipHighlights from "../components/InternshipHighlights";
import InternshipForm from "../components/InternshipForm";

function OfflineInternship() {
  const [preselected, setPreselected] = useState(null);

  const handleRegister = (slug) => {
    setPreselected({ slug, key: Date.now() });
  };

  return (
    <>
      <InternshipHero
        mode="Offline"
        title="Build Your Career Offline"
        subtitle="Learn with Classroom Training."
      />
      <InternshipSection mode="Offline" onRegister={handleRegister} />
      <InternshipHighlights />
      <InternshipForm mode="Offline" preselected={preselected} />
      <Footer />
    </>
  );
}

export default OfflineInternship;
