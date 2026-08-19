import { useState } from "react";
import internships from "../data/internships";
import InternshipCard from "./InternshipCard";
import "./Internship.css";

function InternshipSection({ mode, onRegister }) {

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  const filtered = internships.filter((item) => {

    const searchMatch =
      item.title.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || item.category === category;

    const modeMatch =
      !mode || item.mode === mode || item.mode === "Both";

    return searchMatch && categoryMatch && modeMatch;
  });

  return (
    <section className="internship-section">

      <h2>
        Explore {mode ? `${mode} ` : ""}Internship Programs
      </h2>

      <p>
        Choose the internship that matches your career goals.
      </p>

      <input
        type="text"
        placeholder="Search Internship..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="category-buttons">

        {["All","Technical","Non Technical"].map((btn)=>(
          <button
            key={btn}
            onClick={()=>setCategory(btn)}
            className={
              category===btn ? "active" : ""
            }
          >
            {btn}
          </button>
        ))}

      </div>

      <div className="internship-grid">

        {filtered.map((item)=>(
          <InternshipCard
            key={item.id}
            internship={item}
            onRegister={onRegister}
          />
        ))}

      </div>

    </section>
  );
}

export default InternshipSection;