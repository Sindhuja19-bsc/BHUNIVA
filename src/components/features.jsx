
import React from "react";
import "./features.css";

const features = [
  {
    icon: "📍",
    title: "Map-Based Property Discovery",
    description:
      "Explore plots and land properties across Hyderabad using an interactive map.",
  },
  {
    icon: "🔎",
    title: "Location and Budget Filters",
    description:
      "Find properties based on your preferred location, budget and plot size.",
  },
  {
    icon: "🏡",
    title: "Easy Property Listing",
    description:
      "Property owners can submit their land details, images, price and location.",
  },
  {
    icon: "📋",
    title: "Detailed Property Information",
    description:
      "View property details including location, price, plot size and property type.",
  },
  {
    icon: "🛡️",
    title: "Admin-Assisted Verification",
    description:
      "Submitted properties and documents are reviewed before approval and listing.",
  },
  {
    icon: "🤝",
    title: "Site Visit Requests",
    description:
      "Interested buyers can request a site visit for properties they like.",
  },
];

function Features() {
  return (
    <section className="features-section" id="features">

      <div className="features-heading">
        <span>WHY CHOOSE BHUNIVA</span>

        <h2>
          Everything You Need to Find
          <span> Your Perfect Plot</span>
        </h2>

        <p>
          A simpler way to discover, explore and list
          properties across Hyderabad.
        </p>
      </div>

      <div className="features-grid">

        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;
