// src/pages/SmartMarketing.jsx
import React from 'react';
 // We will create this next

// --- Reusable Child Components ---

const TrustBadge = () => (
  <div className="trust">
    <div className="avatars">
      <img src="https://i.pravatar.cc/40?img=12" alt="User" />
      <img src="https://i.pravatar.cc/40?img=32" alt="User" />
      <img src="https://i.pravatar.cc/40?img=45" alt="User" />
    </div>
    <span>Over <strong>10,000+</strong> professionals trust us</span>
  </div>
);

const FeatureCard = ({ icon, bgClass, title, subtitle, description }) => (
  <div className="card">
    <div className={`icon ${bgClass}`}>{icon}</div>
    <h3>{title}</h3>
    <small>{subtitle}</small>
    <p>{description}</p>
  </div>
);

// --- Main Component ---
const SmartMarketing = () => {
  // Data array for the features section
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
      {/* Hero Section */}
      <section className="hero">
        <h1>
          Code Your Career<br />
          <span>PREPARE. PRACTICE. PERFORM</span>
        </h1>
        <p>
          Experience the joy of learning through real-world problem solving.
          Build skills that transform your passion into a powerful tech career.
        </p>

        <div className="hero-actions">
          <button className="btn primary">Book your Demo</button>
          <button className="btn outline">Our services</button>
          <TrustBadge />
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="features">
        {featuresData.map((item, index) => (
          <FeatureCard
            key={index}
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

export default SmartMarketing;