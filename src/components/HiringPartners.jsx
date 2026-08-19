import "./HiringPartners.css";

const companies = [
  { name: "Google" },
  { name: "Microsoft" },
  { name: "Amazon" },
  { name: "Infosys" },
  { name: "TCS" },
  { name: "Wipro" },
  { name: "Accenture" },
  { name: "IBM" },
];

function HiringPartners() {
  return (
    <section className="partners"
     data-aos="fade-up">

      <div className="partners-heading">

        <h2>Our Hiring Partners</h2>

        <p>
          Trusted by leading companies hiring skilled professionals.
        </p>

      </div>

      <div className="slider">

        <div className="slide-track">

          {[...companies, ...companies].map((company, index) => (

            <div className="slide" key={index}>

              <span className="partner-badge">
                {company.name}
              </span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HiringPartners;