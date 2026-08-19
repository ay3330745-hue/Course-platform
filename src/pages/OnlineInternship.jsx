import { useState } from "react";
import InternshipHero from "../components/InternshipHero";
import InternshipSection from "../components/InternshipSection";
import Footer from "../components/Footer";
import InternshipHighlights from "../components/InternshipHighlights";
import InternshipForm from "../components/InternshipForm";

function OnlineInternship() {
  const [preselected, setPreselected] = useState(null);

  const handleRegister = (slug) => {
    setPreselected({ slug, key: Date.now() });
  };

  return (
    <>
      <InternshipHero mode="Online" />
      <InternshipSection mode="Online" onRegister={handleRegister} />
      <InternshipHighlights />
      <InternshipForm mode="Online" preselected={preselected} />
      <Footer />
    </>
  );
}

export default OnlineInternship;
