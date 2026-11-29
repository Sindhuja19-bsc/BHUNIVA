
import React from "react";
import "./PropertyCategories.css";

const categories = [
  {
    id: 1,
    title: "Residential Plots",
    description:
      "Discover plots suitable for building your dream home.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    link: "#explore",
  },
  {
    id: 2,
    title: "Commercial Plots",
    description:
      "Explore land opportunities for shops and businesses.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
    link: "#explore",
  },
  {
    id: 3,
    title: "Open Plots",
    description:
      "Find open plots in developing locations across Hyderabad.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    link: "#explore",
  },
  {
    id: 4,
    title: "Land Properties",
    description:
      "Explore land options for different investment needs.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    link: "#explore",
  },
];

function PropertyCategories() {
  return (
    <section className="categories-section" id="categories">

      <div className="categories-heading">
        <span>EXPLORE BHUNIVA</span>

        <h2>
          Find Properties <span>By Category</span>
        </h2>

        <p>
          Explore different types of properties
          and find the right space for your future.
        </p>
      </div>

      <div className="categories-grid">

        {categories.map((category) => (
          <a
            href={category.link}
            className="category-card"
            key={category.id}
          >
            <div className="category-image">
              <img
                src={category.image}
                alt={category.title}
              />
            </div>

            <div className="category-content">
              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <span className="category-link">
                Explore Properties →
              </span>
            </div>
          </a>
        ))}

      </div>

    </section>
  );
}

export default PropertyCategories;
