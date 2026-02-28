// Privacy Policy page component
export default function Privacy() {
  return (
    <div className="page">

      {/* ===== HERO SECTION ===== */}
      <section className="page-hero">

        {/* Page title */}
        <h1>Privacy Policy</h1>
      </section>

      {/* ===== CONTENT SECTION ===== */}
      <div className="privacy-content">

        {/* Intro statement */}
        <p>
          Edupoly Solutions Private Ltd respects your privacy and is committed
          to protecting your personal information.
        </p>

        {/* Data usage explanation */}
        <p>
          Information collected during demo registrations, enquiries, or course
          enrollments is used strictly for educational and communication purposes.
        </p>

        {/* Data sharing policy */}
        <p>
          We do not sell, rent, or share personal data with third parties without
          user consent unless required by law.
        </p>

        {/* Footer note */}
        <p>
          © Edupoly Solutions Private Ltd. All rights reserved.
        </p>
      </div>
    </div>
  );
}