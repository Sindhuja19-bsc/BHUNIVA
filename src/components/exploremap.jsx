
import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./ExploreMap.css";

// BHUNIVA Hyderabad locations
const locations = [
  "Kokapet",
  "Tellapur",
  "Adibatla",
  "Shamshabad",
  "Gachibowli",
  "Medchal",
  "Kompally",
];

// Approximate area-level coordinates.
// These are not verified individual property locations.
const properties = [
  {
    id: 1,
    title: "Residential Plot",
    location: "Kokapet",
    type: "Residential",
    price: 8500000,
    size: 200,
    coordinates: [17.392, 78.337],
  },
  {
    id: 2,
    title: "Premium Open Plot",
    location: "Kokapet",
    type: "Open Plot",
    price: 9500000,
    size: 300,
    coordinates: [17.398, 78.345],
  },
  {
    id: 3,
    title: "Residential Land",
    location: "Tellapur",
    type: "Land Property",
    price: 6500000,
    size: 250,
    coordinates: [17.463, 78.296],
  },
  {
    id: 4,
    title: "Open Plot",
    location: "Adibatla",
    type: "Open Plot",
    price: 4200000,
    size: 300,
    coordinates: [17.200, 78.561],
  },
  {
    id: 5,
    title: "Residential Plot",
    location: "Shamshabad",
    type: "Residential",
    price: 5500000,
    size: 200,
    coordinates: [17.135, 78.398],
  },
  {
    id: 6,
    title: "Commercial Plot",
    location: "Gachibowli",
    type: "Commercial",
    price: 12000000,
    size: 400,
    coordinates: [17.440, 78.348],
  },
  {
    id: 7,
    title: "Residential Plot",
    location: "Medchal",
    type: "Residential",
    price: 3800000,
    size: 250,
    coordinates: [17.629, 78.481],
  },
  {
    id: 8,
    title: "Open Land",
    location: "Kompally",
    type: "Land Property",
    price: 4800000,
    size: 300,
    coordinates: [17.540, 78.485],
  },
  {
    id: 9,
    title: "Commercial Land",
    location: "Adibatla",
    type: "Commercial",
    price: 7500000,
    size: 400,
    coordinates: [17.205, 78.568],
  },
  {
    id: 10,
    title: "Residential Plot",
    location: "Tellapur",
    type: "Residential",
    price: 7200000,
    size: 200,
    coordinates: [17.468, 78.302],
  },
];

function ExploreMap() {
  const [location, setLocation] = useState("All");
  const [propertyType, setPropertyType] = useState("All");
  const [maxBudget, setMaxBudget] = useState(15000000);
  const [plotSize, setPlotSize] = useState("All");

  // Filter properties based on selected options
  const filteredProperties = properties.filter((property) => {
    const locationMatch =
      location === "All" || property.location === location;

    const typeMatch =
      propertyType === "All" || property.type === propertyType;

    const budgetMatch = property.price <= maxBudget;

    let sizeMatch = true;

    if (plotSize === "0-150") {
      sizeMatch = property.size <= 150;
    } else if (plotSize === "151-300") {
      sizeMatch =
        property.size >= 151 && property.size <= 300;
    } else if (plotSize === "301+") {
      sizeMatch = property.size >= 301;
    }

    return (
      locationMatch &&
      typeMatch &&
      budgetMatch &&
      sizeMatch
    );
  });

  const formatPrice = (price) => {
    return "₹" + price.toLocaleString("en-IN");
  };

  const formatBudget = (amount) => {
    if (amount >= 10000000) {
      return "₹" + (amount / 10000000).toFixed(2) + " Cr";
    }

    return "₹" + (amount / 100000).toFixed(0) + " L";
  };

  return (
    <section className="explore-section" id="explore">

      {/* Section heading */}

      <div className="explore-heading">
        <span className="section-label">
          FIND YOUR IDEAL PROPERTY
        </span>

        <h2>
          Explore Plots <span>with Live Map</span>
        </h2>

        <p>
          Discover properties across Hyderabad.
          Search in Kokapet, Tellapur, Adibatla,
          Shamshabad, Gachibowli, Medchal and Kompally.
        </p>
      </div>

      {/* Property filters */}

      <div className="filter-container">

        <div className="filter-group">
          <label>Location</label>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="All">All Locations</option>

            {locations.map((place) => (
              <option key={place} value={place}>
                {place}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>Property Type</label>

          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Residential">Residential</option>
            <option value="Commercial">Commercial</option>
            <option value="Open Plot">Open Plots</option>
            <option value="Land Property">Land Properties</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Plot Size</label>

          <select
            value={plotSize}
            onChange={(e) => setPlotSize(e.target.value)}
          >
            <option value="All">Any Size</option>
            <option value="0-150">Up to 150 sq. yd.</option>
            <option value="151-300">151–300 sq. yd.</option>
            <option value="301+">Above 300 sq. yd.</option>
          </select>
        </div>

        <div className="filter-group budget-filter">
          <label>
            Maximum Budget: {formatBudget(maxBudget)}
          </label>

          <input
            type="range"
            min="2500000"
            max="15000000"
            step="500000"
            value={maxBudget}
            onChange={(e) =>
              setMaxBudget(Number(e.target.value))
            }
          />
        </div>

      </div>

      {/* Property count */}

      <div className="property-count">
        Showing <strong>{filteredProperties.length}</strong>{" "}
        sample properties
      </div>

      {/* Hyderabad map */}

      <div className="map-container" id="property-map">

        <MapContainer
          center={[17.385, 78.455]}
          zoom={10}
          scrollWheelZoom={true}
          className="property-map"
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {filteredProperties.map((property) => (
            <CircleMarker
              key={property.id}
              center={property.coordinates}
              radius={9}
              pathOptions={{
                color: "#FFFFFF",
                fillColor: "#174D3A",
                fillOpacity: 1,
                weight: 2,
              }}
            >
              <Popup>
                <div className="map-popup">
                  <h3>{property.title}</h3>
                  <p>{property.location}, Hyderabad</p>
                  <p>{property.type}</p>
                  <strong>{formatPrice(property.price)}</strong>
                  <p>{property.size} sq. yd.</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        </MapContainer>

      </div>

      {/* Property cards */}

      <div className="property-listings">

        <h3>Available Properties</h3>

        {filteredProperties.length > 0 ? (
          <div className="property-grid">

            {filteredProperties.map((property) => (
              <div className="property-card" key={property.id}>

                <span className="property-type">
                  {property.type}
                </span>

                <h4>{property.title}</h4>

                <p>
                  📍 {property.location}, Hyderabad
                </p>

                <div className="property-info">
                  <span>{property.size} sq. yd.</span>
                  <strong>{formatPrice(property.price)}</strong>
                </div>

              </div>
            ))}

          </div>
        ) : (
          <p className="no-properties">
            No properties match your selected filters.
            Try changing your search.
          </p>
        )}

      </div>

      {/* Explore map button */}

      <div className="explore-action">
        <a href="#property-map">
          Explore Map →
        </a>
      </div>

    </section>
  );
}

export default ExploreMap;
