// src/pages/SmartMarketing.jsx

// Importing React (needed for JSX)
import React from 'react';

// --- Reusable Child Components ---

// Small trust badge component (used in hero section)
const TrustBadge = () => (
  <div className="trust">

    {/* User avatars (just for social proof UI) */}
    <div className="avatars">
      <img src="https://i.pravatar.cc/40?img=12" alt="User" />
      <img src="https://i.pravatar.cc/40?img=32" alt="User" />
      <img src="https://i.pravatar.cc/40?img=45" alt="User" />
    </div>

    {/* Text showing credibility */}
    <span>
      Over <strong>10,000+</strong> professionals trust us
    </span>
  </div>
);

// Reusable card component for features section
const FeatureCard = ({ icon, bgClass, title, subtitle, description }) => (
  <div className="card">

    {/* Icon with dynamic background color */}
    <div className={`icon ${bgClass}`}>
      {icon}
    </div>

    {/* Title */}
    <h3>{title}</h3>

    {/* Small subtitle */}
    <small>{subtitle}</small>

    {/* Description */}
    <p>{description}</p>
  </div>
);

// --- Main Component ---
const SmartMarketing = () => {

  // Data array for features (clean approach instead of hardcoding UI)
  const featuresData = [
    {
      icon: '🎓',
      bgClass: 'blue',
      title: 'Industry Ready Freshers Programs',
      subtitle: 'Career-focused structured training',
      description: 'Hands-on training, live projects, and interview preparation to make you industry-ready from day one.'
    },
    {
      icon: '📈',
      bgClass: 'green',
      title: 'Demanding Upskilling Courses',
      subtitle: 'Master trending technologies',
      description: 'Learn high-demand skills like AI, Full Stack, Cloud, and Data Science with practical industry-oriented curriculum.'
    },
    {
      icon: '📝',
      bgClass: 'orange',
      title: 'Skill Assessment Career Platform',
      subtitle: 'Measure. Improve. Excel.',
      description: 'Track your performance with structured assessments, coding challenges, and detailed analytics reports.'
    },
    {
      icon: '🤝',
      bgClass: 'purple',
      title: 'Hire from US for Curated Profiles',
      subtitle: 'Connect with top talent',
      description: 'Access pre-evaluated, job-ready candidates with verified skills for faster and smarter hiring.'
    }
  ];

  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="hero">

        {/* Main heading */}
        <h1>
          Code Your Career<br />
          <span>PREPARE. PRACTICE. PERFORM</span>
        </h1>

        {/* Supporting text */}
        <p>
          Experience the joy of learning through real-world problem solving.
          Build skills that transform your passion into a powerful tech career.
        </p>

        {/* CTA buttons + trust badge */}
        <div className="hero-actions">
          <button className="btn primary">Book your Demo</button>
          <button className="btn outline">Our services</button>

          {/* Social proof component */}
          <TrustBadge />
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="features">

        {/* Looping through featuresData to render cards dynamically */}
        {featuresData.map((item, index) => (
          <FeatureCard
            key={index} // key is required for list rendering
            icon={item.icon}
            bgClass={item.bgClass}
            title={item.title}
            subtitle={item.subtitle}
            description={item.description}
          />
        ))}
      </section>
    </>
  );
};

// Exporting component so it can be used in routing/pages
export default SmartMarketing;