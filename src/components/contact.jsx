
import React, { useState } from "react";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Contact form design is ready. Message submission will be enabled after backend integration.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-heading">
        <span>GET IN TOUCH</span>
        <h2>Let's Find Your Perfect Property</h2>
        <p>
          Have questions about buying or listing a property?
          Our team is here to help.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact BHUNIVA</h3>
          <p>
            Connect with us to explore property opportunities
            across Hyderabad.
          </p>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>🏢</span>
            <div>
              <h4>Company</h4>
              <p>AMIK PRIVATE LIMITED</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>🌐</span>
            <div>
              <h4>Platform</h4>
              <p>BHUNIVA – Property Discovery</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Us a Message</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Your Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="How can we help you?"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
