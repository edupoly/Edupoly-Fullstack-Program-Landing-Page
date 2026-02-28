// Component to showcase companies where alumni are placed
export default function AlumniWall() {

  // Array of company logo URLs
  const companies = [
    "https://edupoly.in/assets/epam_logo_light.svg",
    "https://edupoly.in/assets/Cognizant_logo_2022.png",
    "https://edupoly.in/assets/dassault.png",
    "https://edupoly.in/assets/datagrid.png",
    "https://edupoly.in/assets/west%20agile.png",
    "https://edupoly.in/assets/infinitylogo3.png",
    "https://edupoly.in/assets/c360.png",
    "https://edupoly.in/assets/allentics.jpg",
    "https://edupoly.in/assets/merit-logo.webp",
    "https://edupoly.in/assets/syntel.png",
    "https://edupoly.in/assets/TRST01.png",
    "https://edupoly.in/assets/whitehat-logo.svg"
  ];

  return (
    <section className="alumni-wall">

      {/* ===== HEADER SECTION ===== */}
      <div className="alumni-header">

        {/* Title */}
        <h2>Our Alumni Students work at</h2>

        {/* Description */}
        <p>
          We are proud to have our students placed in some of the leading
          organizations worldwide.
        </p>
      </div>

      {/* ===== GRID OF COMPANY LOGOS ===== */}
      <div className="alumni-grid">

        {/* Loop through company logos */}
        {companies.map((logo, index) => (
          <div className="alumni-tile" key={index}>

            {/* Company logo */}
            <img
              src={logo}
              alt="Alumni Company Logo"
              loading="lazy" // improves performance
            />
          </div>
        ))}

      </div>
    </section>
  );
}