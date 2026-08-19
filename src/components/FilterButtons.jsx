import "./FilterButtons.css";

function FilterButtons({ activeFilter, setActiveFilter }) {
  const filters = ["All", "AI Tools", "Technical", "Non Technical"];

  return (
    <section className="filter-section">
      <h2 className="filter-title">Browse Our Courses</h2>

      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
    </section>
  );
}

export default FilterButtons;