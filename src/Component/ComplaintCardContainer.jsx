import React from "react";
import ComplaintCard from "./ComplaintCard";
import ComplaintAnalysis from "./ComplaintAnalysis";
import "./ComplaintCardContainer.css";

export default function ComplaintCardContainer({
  complaints,
  layout = "list",
}) {
  const sample = [
    {
      title: "Street Light",
      caseId: "CVC-2025-001238",
      status: "Resolved",
      priority: "Medium",
      description:
        "Street light not working for past 3 days, causing safety concerns for pedestrians and vehicles during night hours.",
      location: "Park Street, Sector 12, Gurgaon",
      submitted: "12 Jan 2025, 10:15 pm",
      updated: "15 Jan 2025, 02:45 pm",
      imagesCount: 1,
      department: "Electrical",
      assignee: "Priya Sharma",
      slaCompleted: 40,
      slaTotal: 48,
      votes: 8,
      comments: 1,
      rating: 4,
    },
    {
      title: "Pothole",
      caseId: "CVC-2025-001245",
      status: "Pending",
      priority: "High",
      description:
        "Large pothole near city bus stop creating hazard for two-wheelers and causing frequent delays.",
      location: "Xavier Road, Block B",
      submitted: "22 Jan 2025, 09:25 am",
      updated: "25 Jan 2025, 11:05 am",
      imagesCount: 3,
      department: "Roads",
      assignee: "Amit Kumar",
      slaCompleted: 12,
      slaTotal: 72,
      votes: 16,
      comments: 3,
      rating: 3,
    },
    {
      title: "Overflowing Drain",
      caseId: "CVC-2025-001262",
      status: "Escalated",
      priority: "High",
      description:
        "Drain blocked near market area; water overflowing into the street and affecting small shops.",
      location: "Market Road, Zone 3",
      submitted: "01 Feb 2025, 07:40 am",
      updated: "02 Feb 2025, 08:15 am",
      imagesCount: 2,
      department: "Sanitation",
      assignee: "Rohit Verma",
      slaCompleted: 8,
      slaTotal: 24,
      votes: 3,
      comments: 4,
      rating: 2,
    },
  ];

  const list =
    Array.isArray(complaints) && complaints.length ? complaints : sample;

  const handleView = (c) => {
    // Placeholder action - replace with navigation or modal as needed
    // eslint-disable-next-line no-alert
    alert(`Open complaint ${c.caseId}`);
  };

  return (
    <section className="complaint-container">
      <div className="container-header">
        <h3>Recent Complaints</h3>
        <div className="header-actions">
          <button className="btn small">New Complaint</button>
          <button className="btn outline small">Filter</button>
        </div>
      </div>

      <ComplaintAnalysis data={list} />

      <div
        className={`complaint-grid ${layout === "horizontal" ? "horizontal" : ""}`}
        role={layout === "horizontal" ? "list" : undefined}
        aria-label="complaint list"
      >
        {list.map((c, i) => (
          <div
            className="card-wrap"
            role={layout === "horizontal" ? "listitem" : undefined}
            key={c.caseId || i}
          >
            <ComplaintCard {...c} onView={() => handleView(c)} />
          </div>
        ))}
      </div>
    </section>
  );
}
