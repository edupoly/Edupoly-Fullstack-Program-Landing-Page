export default function FeatureSection({ title, items }) {
  return (
    <section className="features">
      <h2>{title}</h2>

      <div className="feature-grid">
        {items.map((item, index) => (
          <div className="feature-card" key={index}>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
