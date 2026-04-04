import React from "react";
import "./ComplaintTracking.css";

function ComplaintTracking() {
  const complaints = [
    {
      id: "CT001",
      title: "Pothole on Main Street",
      category: "Road & Pavement",
      status: "Pending",
      submittedDate: "2024-02-10",
      location: "Main Street, Area 5",
    },
    {
      id: "CT002",
      title: "Street Light Not Working",
      category: "Street Lighting",
      status: "In Progress",
      submittedDate: "2024-02-08",
      location: "Park Road, Area 3",
    },
    {
      id: "CT003",
      title: "Water Leakage from Pipe",
      category: "Water Supply",
      status: "Resolved",
      submittedDate: "2024-02-05",
      location: "Sector 7, Area 2",
    },
    {
      id: "CT004",
      title: "Garbage Not Collected",
      category: "Sanitation",
      status: "In Progress",
      submittedDate: "2024-02-12",
      location: "Residential Area, Block A",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "badge-pending";
      case "In Progress":
        return "badge-in-progress";
      case "Resolved":
        return "badge-resolved";
      default:
        return "badge-warning";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return "⏳";
      case "In Progress":
        return "🔄";
      case "Resolved":
        return "✅";
      default:
        return "❓";
    }
  };

  return (
    <section className="complaint-tracking-section">
      <div className="tracking-container container">
        <div className="tracking-header">
          <h2>Track Your Complaints</h2>
          <p>Monitor the status of your submitted civic complaints</p>
        </div>

        <div className="tracking-list">
          {complaints.map((complaint, index) => (
            <div
              key={complaint.id}
              className="tracking-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="tracking-header-row">
                <div className="complaint-id">
                  <strong>Ref: {complaint.id}</strong>
                </div>
                <div className={`badge ${getStatusColor(complaint.status)}`}>
                  <span className="status-icon">
                    {getStatusIcon(complaint.status)}
                  </span>
                  {complaint.status}
                </div>
              </div>

              <div className="tracking-content">
                <h3 className="complaint-title">{complaint.title}</h3>
                <p className="complaint-description">
                  <strong>Category:</strong> {complaint.category}
                </p>
                <p className="complaint-description">
                  <strong>Location:</strong> {complaint.location}
                </p>
                <p className="complaint-date">
                  Submitted on:{" "}
                  {new Date(complaint.submittedDate).toLocaleDateString()}
                </p>
              </div>

              <div className="tracking-actions">
                <button className="btn-ghost btn-small">View Details</button>
              </div>
            </div>
          ))}
        </div>

        <div className="tracking-footer">
          <button className="btn-primary btn-large">View All Complaints</button>
        </div>
      </div>
    </section>
  );
}

export default ComplaintTracking;
