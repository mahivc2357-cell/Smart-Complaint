import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("overview");
  const [complaints, setComplaints] = useState([]);
  const [authorities, setAuthorities] = useState([]);
  const [stats, setStats] = useState({
    total: 0, pending: 0, inProgress: 0, resolved: 0, highPriority: 0
  });

  const menuItems = [
    { id: "overview", label: "Dashboard Overview", icon: "📊" },
    { id: "complaints", label: "All Complaints", icon: "📋" },
    { id: "users", label: "Users Management", icon: "👥" },
    { id: "reports", label: "Reports & Analytics", icon: "📈" },
    { id: "settings", label: "System Settings", icon: "⚙️" },
    { id: "feedback", label: "User Feedback", icon: "💬" },
    { id: "logout", label: "Logout", icon: "🚪" },
  ];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };

        // Fetch Complaints
        const compRes = await fetch('http://localhost:5000/api/complaints', { headers });
        if(compRes.ok) {
          const compData = await compRes.json();
          setComplaints(compData);
        }

        // Fetch Stats
        const statsRes = await fetch('http://localhost:5000/api/dashboard/stats', { headers });
        if(statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }

        // Fetch Authorities for Assignment
        const authRes = await fetch('http://localhost:5000/api/auth/authorities', { headers });
        if(authRes.ok) {
          const authData = await authRes.json();
          setAuthorities(authData);
        }
      } catch (err) {
        console.error("Error fetching admin dashboard data:", err);
      }
    };

    fetchDashboardData();
  }, []);

  const handleAssignAuthority = async (complaintId, authorityId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/complaints/${complaintId}/details`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ assignedAuthority: authorityId })
      });
      
      if(response.ok) {
        alert('Complaint assigned successfully!');
        // Update local state to reflect assignment
        setComplaints(complaints.map(c => 
          c._id === complaintId ? { ...c, assignedAuthority: authorityId, status: c.status === 'Pending' ? 'In Progress' : c.status } : c
        ));
      } else {
        alert('Failed to assign complaint');
      }
    } catch (err) {
       console.error("Error formatting assignment: ", err);
    }
  };

  const dashboardStats = [
    { label: "Total Complaints", value: stats.total, icon: "👤" },
    { label: "Pending Issues", value: stats.pending, icon: "📥" },
    { label: "In Progress", value: stats.inProgress, icon: "⏱️" },
    { label: "Resolved", value: stats.resolved, icon: "⭐" },
  ];

  return (
    <div className="admin-dashboard">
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
              onClick={() => {
                if (item.id === "logout") {
                  localStorage.clear();
                  window.location.href = "/login";
                } else setActiveMenu(item.id);
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="admin-content">
        {activeMenu === "overview" && (
          <div className="content-section">
            <div className="section-header">
              <h1>Dashboard Overview</h1>
              <p>Welcome back, Administrator</p>
            </div>

            <div className="stats-grid">
              {dashboardStats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="recent-section">
              <h2>Recent Complaints</h2>
              <table className="complaints-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Assign Authority</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.length > 0 ? (
                    complaints.slice(0, 5).map((complaint) => (
                      <tr key={complaint._id}>
                        <td>{complaint.title}</td>
                        <td>
                          <span className={`status-badge status-${complaint.status.toLowerCase().replace(" ", "-")}`}>
                            {complaint.status}
                          </span>
                        </td>
                        <td>
                          <span className={`priority-badge priority-${complaint.priority?.toLowerCase() || 'low'}`}>
                            {complaint.priority || 'Low'}
                          </span>
                        </td>
                        <td>
                          <select 
                            className="form-select" 
                            style={{ padding: '0.2rem', borderRadius: '4px' }}
                            value={complaint.assignedAuthority || ""}
                            onChange={(e) => handleAssignAuthority(complaint._id, e.target.value)}
                          >
                            <option value="">-- Assign --</option>
                            {authorities.map(auth => (
                              <option key={auth._id} value={auth._id}>{auth.name} ({auth.department})</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">No complaints found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeMenu === "complaints" && (
          <div className="content-section">
            <div className="section-header">
              <h1>All Complaints Management</h1>
            </div>
            <table className="complaints-table">
                <thead>
                  <tr>
                    <th>Complaint ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Citizen</th>
                    <th>Assign Authority</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((complaint) => (
                    <tr key={complaint._id}>
                      <td>{complaint._id.substring(0,6)}...</td>
                      <td>{complaint.title}</td>
                      <td>{complaint.complaintType}</td>
                      <td>
                        <span className={`status-badge status-${complaint.status.toLowerCase().replace(" ", "-")}`}>
                          {complaint.status}
                        </span>
                      </td>
                      <td>{complaint.complainerName}</td>
                      <td>
                         <select 
                            className="form-select" 
                            style={{ padding: '0.2rem', borderRadius: '4px' }}
                            value={complaint.assignedAuthority || ""}
                            onChange={(e) => handleAssignAuthority(complaint._id, e.target.value)}
                          >
                            <option value="">-- Assign --</option>
                            {authorities.map(auth => (
                              <option key={auth._id} value={auth._id}>{auth.name} ({auth.department})</option>
                            ))}
                          </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
        )}

        {activeMenu !== "overview" && activeMenu !== "complaints" && (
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
