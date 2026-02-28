// Reusable component to display a section of features
// Accepts:
// - title → section heading
// - items → array of content (can be text, JSX, or components)

export default function FeatureSection({ title, items }) {
  return (
    // Section wrapper
    <section className="features">

      {/* Section title */}
      <h2>{title}</h2>

      {/* Grid layout for feature cards */}
      <div className="feature-grid">

        {/* Loop through items and render each as a card */}
        {items.map((item, index) => (
          <div className="feature-card" key={index}>
            {/* Each item can be dynamic (string / JSX / component) */}
            {item}
          </div>
        ))}

      </div>
    </section>
  );
}