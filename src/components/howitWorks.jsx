
import React from "react";
import "./howitworks.css";

const buyerSteps = [
  {
    number: "01",
    title: "Explore Properties",
    description:
      "Discover available plots and land properties across Hyderabad.",
    icon: "🔍",
  },
  {
    number: "02",
    title: "Search Your Way",
    description:
      "Find suitable properties using map, location and budget filters.",
    icon: "📍",
  },
  {
    number: "03",
    title: "View Property Details",
    description:
      "Explore property information, including price and plot size.",
    icon: "🏡",
  },
  {
    number: "04",
    title: "Request a Site Visit",
    description:
      "Request a visit to explore your preferred property in person.",
    icon: "🤝",
  },
];

const sellerSteps = [
  {
    number: "01",
    title: "Submit Your Property",
    description:
      "Register and provide property details, images, price and location.",
    icon: "📝",
  },
  {
    number: "02",
    title: "Submit Documents",
    description:
      "Provide the required property documents for review.",
    icon: "📄",
  },
  {
    number: "03",
    title: "Get Your Property Listed",
    description:
      "After approval, your property can be listed for buyers to explore.",
    icon: "🏢",
  },
];

function ProcessCard({ title, subtitle, steps, type }) {
  return (
    <div className={`process-card ${type}`}>
      <div className="process-card-header">
        <div className="process-icon">
          {type === "buyer-card" ? "🏡" : "🏗️"}
        </div>

        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
      </div>

      <div className="process-steps">
        {steps.map((step) => (
          <div className="process-step" key={step.number}>
            <div className="step-number">
              {step.number}
            </div>

            <div className="step-icon">
              {step.icon}
            </div>

            <div className="step-content">
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      <a
        href={type === "buyer-card" ? "#explore" : "#list-property"}
        className="process-link"
      >
        {type === "buyer-card"
          ? "Explore Properties →"
          : "List Your Property →"}
      </a>
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">

      <div className="how-heading">
        <span className="section-label">
          SIMPLE STEPS. SMARTER PROPERTY DISCOVERY.
        </span>

        <h2>
          How <span>BHUNIVA</span> Works
        </h2>

        <p>
          Whether you are looking to buy land or list your
          property, BHUNIVA makes the journey simpler.
        </p>
      </div>

      <div className="process-container">

        <ProcessCard
          title="For Buyers"
          subtitle="Find the right property for your future."
          steps={buyerSteps}
          type="buyer-card"
        />

        <ProcessCard
          title="For Sellers"
          subtitle="List your property with confidence."
          steps={sellerSteps}
          type="seller-card"
        />

      </div>

    </section>
  );
}

export default HowItWorks;
