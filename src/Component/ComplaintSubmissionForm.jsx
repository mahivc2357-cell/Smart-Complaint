import React, { useState } from "react";
import "./ComplaintSubmissionForm.css";

function ComplaintSubmissionForm() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    category: "",
    description: "",
    location: "",
    image: null,
  });

  const [submitted, setSubmitted] = useState(false);

  const categories = [
    "Select a Category",
    "Road & Pavement",
    "Water Supply",
    "Electricity",
    "Sanitation",
    "Traffic",
    "Street Lighting",
    "Public Parks",
    "Other",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate form
    if (
      !formData.name ||
      !formData.contact ||
      !formData.category ||
      !formData.description ||
      !formData.location
    ) {
      alert("Please fill all required fields");
      return;
    }

    console.log("Form submitted:", formData);
    setSubmitted(true);

    // Reset form after 2 seconds
    setTimeout(() => {
      setFormData({
        name: "",
        contact: "",
        category: "",
        description: "",
        location: "",
        image: null,
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <section className="complaint-form-section">
      <div className="form-container container">
        <div className="form-header">
          <h2>Report a Civic Issue</h2>
          <p>Help us improve your city by reporting issues in your area</p>
        </div>

        {submitted && (
          <div className="alert alert-success">
            <span>✓</span>
            <div>
              <strong>Complaint Submitted Successfully!</strong>
              <p>
                Your complaint has been registered. You can track its status
                using your reference number.
              </p>
            </div>
          </div>
        )}

        <form className="complaint-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact">Contact Number *</label>
              <input
                type="tel"
                id="contact"
                name="contact"
                placeholder="Enter your phone number"
                value={formData.contact}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                {categories.map((cat, idx) => (
                  <option
                    key={idx}
                    value={cat === "Select a Category" ? "" : cat}
                  >
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                placeholder="Enter the location/address"
                value={formData.location}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the issue in detail..."
              value={formData.description}
              onChange={handleInputChange}
              rows="6"
              required
            ></textarea>
          </div>

          <div className="form-group full-width">
            <label htmlFor="image">Upload Image (Optional)</label>
            <div className="file-input-wrapper">
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleFileChange}
              />
              <label htmlFor="image" className="file-label">
                <span>📷 Choose Image</span>
                {formData.image && (
                  <span className="file-name">{formData.image.name}</span>
                )}
              </label>
            </div>
            <small>Max file size: 5MB. Supported formats: JPG, PNG, GIF</small>
          </div>

          <button type="submit" className="btn-primary btn-submit">
            Submit Complaint
          </button>
        </form>
      </div>
    </section>
  );
}

export default ComplaintSubmissionForm;
