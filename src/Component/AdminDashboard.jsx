import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("overview");

  const menuItems = [
    { id: "overview", label: "Dashboard Overview", icon: "📊" },
    { id: "complaints", label: "All Complaints", icon: "📋" },
    { id: "users", label: "Users Management", icon: "👥" },
    { id: "reports", label: "Reports & Analytics", icon: "📈" },
    { id: "settings", label: "System Settings", icon: "⚙️" },
    { id: "feedback", label: "User Feedback", icon: "💬" },
    { id: "logout", label: "Logout", icon: "🚪" },
  ];

  const dashboardStats = [
    { label: "Active Users", value: "3,245", icon: "👤" },
    { label: "Today's Complaints", value: "128", icon: "📥" },
    { label: "Avg. Resolution Time", value: "2.4 days", icon: "⏱️" },
    { label: "Satisfaction Rate", value: "94%", icon: "⭐" },
  ];

  const recentComplaints = [
    {
      id: 1,
      title: "Pothole on Main Street",
      status: "In Progress",
      priority: "High",
      date: "2024-02-15",
    },
    {
      id: 2,
      title: "Water Leakage",
      status: "Pending",
      priority: "High",
      date: "2024-02-15",
    },
    {
      id: 3,
      title: "Street Light Out",
      status: "Resolved",
      priority: "Medium",
      date: "2024-02-14",
    },
  ];

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
          <button className="menu-toggle">☰</button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeMenu === item.id ? "active" : ""}`}
              onClick={() => setActiveMenu(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        {activeMenu === "overview" && (
          <div className="content-section">
            <div className="section-header">
              <h1>Dashboard Overview</h1>
              <p>Welcome back, Administrator</p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
              {dashboardStats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Complaints */}
            <div className="recent-section">
              <h2>Recent Complaints</h2>
              <table className="complaints-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentComplaints.map((complaint) => (
                    <tr key={complaint.id}>
                      <td>{complaint.title}</td>
                      <td>
                        <span
                          className={`status-badge status-${complaint.status.toLowerCase().replace(" ", "-")}`}
                        >
                          {complaint.status}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`priority-badge priority-${complaint.priority.toLowerCase()}`}
                        >
                          {complaint.priority}
                        </span>
                      </td>
                      <td>{complaint.date}</td>
                      <td>
                        <button className="btn-action">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeMenu === "complaints" && (
          <div className="content-section">
            <div className="section-header">
              <h1>All Complaints Management</h1>
              <input
                type="text"
                placeholder="Search complaints..."
                className="search-input"
              />
            </div>
            <p>Complaints management interface goes here</p>
          </div>
        )}

        {activeMenu === "users" && (
          <div className="content-section">
            <div className="section-header">
              <h1>Users Management</h1>
            </div>
            <p>Users management interface goes here</p>
          </div>
        )}

        {activeMenu !== "overview" &&
          activeMenu !== "complaints" &&
          activeMenu !== "users" && (
            <div className="content-section">
              <div className="section-header">
                <h1>{menuItems.find((m) => m.id === activeMenu)?.label}</h1>
              </div>
              <p>This section is under development</p>
            </div>
          )}
      </main>
    </div>
  );
}

export default AdminDashboard;
