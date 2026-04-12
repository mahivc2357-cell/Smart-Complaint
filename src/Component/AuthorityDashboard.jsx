import React, { useMemo, useState, useEffect } from "react";
import styles from "./AuthorityDashboard.module.css";

const categories = ["Infrastructure", "Sanitation", "Urban Planning", "Water", "Environment", "Road & Pavement"];
const statuses = ["Pending", "In Progress", "Resolved", "Assigned"];
const priorities = ["Low", "Medium", "High"];

const AuthorityDashboard = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const [complaints, setComplaints] = useState([]);
  const [statsData, setStatsData] = useState(null);

  useEffect(() => {
    const fetchAuthorityData = async () => {
      try {
        const token = localStorage.getItem('token');
        const headers = { 'Authorization': `Bearer ${token}` };

        const compRes = await fetch('http://localhost:5000/api/complaints', { headers });
        if(compRes.ok) {
          const compData = await compRes.json();
          setComplaints(compData);
        }

        const statsRes = await fetch('http://localhost:5000/api/dashboard/stats', { headers });
        if(statsRes.ok) {
          const s = await statsRes.json();
          setStatsData(s);
        }
      } catch (err) {
        console.error("Error fetching authority dashboard data:", err);
      }
    };
    fetchAuthorityData();
  }, []);

  const handleStatusUpdate = async (complaintId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/complaints/${complaintId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus, remark: `Status updated by authority` })
      });
      
      if(response.ok) {
        alert('Complaint status updated successfully!');
        setComplaints(complaints.map(c => 
          c._id === complaintId ? { ...c, status: newStatus } : c
        ));
      } else {
        alert('Failed to update status');
      }
    } catch (err) {
       console.error("Error updating status: ", err);
    }
  };

  const filteredComplaints = useMemo(() => {
    return complaints.filter((item) => {
      const matchesSearch =
        search.trim() === "" ||
        item._id.toLowerCase().includes(search.toLowerCase()) ||
        item.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "" || item.status === statusFilter;
      const matchesCategory =
        categoryFilter === "" || item.complaintType === categoryFilter;
      const matchesPriority =
        priorityFilter === "" || item.priority === priorityFilter;
      const matchesLocation =
        locationFilter.trim() === "" ||
        item.wardNo.toLowerCase().includes(locationFilter.toLowerCase());
      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority &&
        matchesLocation
      );
    });
  }, [complaints, search, statusFilter, categoryFilter, priorityFilter, locationFilter]);

  const stats = useMemo(() => {
    if (statsData) {
       return {
         total: statsData.total || 0,
         pending: statsData.pending || 0,
         inProgress: statsData.inProgress || 0,
         resolved: statsData.resolved || 0,
         highPriority: statsData.highPriority || 0
       };
    }
    return { total: 0, pending: 0, inProgress: 0, resolved: 0, highPriority: 0 };
  }, [statsData]);

  const byCategory = useMemo(() => {
    if (!statsData || !statsData.byCategory) return [];
    return statsData.byCategory.map(c => ({ category: c._id, value: c.count }));
  }, [statsData]);

  const byMonth = useMemo(() => {
    if (!statsData || !statsData.byMonth) return [];
    return statsData.byMonth.map(m => ({ month: `Month ${m._id}`, count: m.count }));
  }, [statsData]);

  const statusDist = useMemo(() => {
    return statuses.map((s) => ({
      status: s,
      value: complaints.filter((i) => i.status === s).length,
    }));
  }, [complaints]);

  const statusClass = (status) => {
    if (status === "Resolved") return styles.statusResolved;
    if (status === "In Progress") return styles.statusInProgress;
    return styles.statusPending;
  };

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.dashboardGrid}>
        <aside className={styles.sidebar}>
          <h2 className={styles.sidebarTitle}>Authority Panel</h2>
          <nav className={styles.sidebarNav}>
            {[
              "Dashboard",
              "Complaints",
              "Map View",
              "Reports",
              "Workers",
              "Profile",
            ].map((item) => (
              <button key={item} className={styles.sidebarButton}>
                {item}
              </button>
            ))}
            <button className={styles.sidebarButton} onClick={() => { localStorage.clear(); window.location.href='/login';}}>Logout</button>
          </nav>
        </aside>

        <main className={styles.mainContent}>
          <section className={styles.cardsSection}>
            <div className={styles.cardsGrid}>
              {[
                { label: "Total Complaints", value: stats.total, variant: "blue" },
                { label: "Pending Complaints", value: stats.pending, variant: "amber" },
                { label: "In Progress", value: stats.inProgress, variant: "indigo" },
                { label: "Resolved Complaints", value: stats.resolved, variant: "green" },
                { label: "High Priority Issues", value: stats.highPriority, variant: "rose" },
              ].map((card) => (
                <div key={card.label} className={`${styles.card} ${styles[`${card.variant}Card`]}`}>
                  <p className={styles.cardTitle}>{card.label}</p>
                  <p className={styles.cardValue}>{card.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.panelSection}>
            <div className={styles.filterRow}>
              <input
                className={styles.searchInput}
                type="text"
                placeholder="Search by ID or keyword"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className={styles.filterBlock}>
                <select className={styles.filterInput} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="">All Status</option>
                  {statuses.map((item) => (<option key={item} value={item}>{item}</option>))}
                </select>
                <select className={styles.filterInput} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                  <option value="">All Category</option>
                  {categories.map((item) => (<option key={item} value={item}>{item}</option>))}
                </select>
                <input
                  className={styles.filterInput}
                  type="text"
                  placeholder="Filter by location"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead className={styles.tableHead}>
                  <tr>
                    {["Complaint ID", "Title", "Category", "Location", "Citizen", "Status", "Priority", "Update Status"].map((title) => (
                      <th key={title} className={styles.tableHeadCell}>{title}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredComplaints.length === 0 ? (
                    <tr>
                      <td colSpan={8} className={styles.emptyRow}>No complaints match the filters or assigned to you.</td>
                    </tr>
                  ) : (
                    filteredComplaints.map((row) => (
                      <tr key={row._id} className={styles.tableRow}>
                        <td className={styles.tableCell}>{row._id.substring(0,6)}...</td>
                        <td className={styles.tableCell}>{row.title}</td>
                        <td className={styles.tableCell}>{row.complaintType}</td>
                        <td className={styles.tableCell}>{row.wardNo}</td>
                        <td className={styles.tableCell}>{row.complainerName}</td>
                        <td className={styles.tableCell}>
                          <span className={`${styles.statusBadge} ${statusClass(row.status)}`}>{row.status}</span>
                        </td>
                        <td className={styles.tableCell}>{row.priority || 'Low'}</td>
                        <td className={styles.tableCell}>
                          <select 
                            className="form-select" 
                            style={{ padding: '0.2rem', borderRadius: '4px' }}
                            value={row.status}
                            onChange={(e) => handleStatusUpdate(row._id, e.target.value)}
                          >
                            {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.statsSection}>
             <article className={styles.chartCard}>
               <h3 className={styles.chartTitle}>Complaints by Category</h3>
               {byCategory.length > 0 ? byCategory.map((item) => {
                 const width = (item.value / Math.max(...byCategory.map((x) => x.value), 1)) * 100;
                 return (
                   <div key={item.category} className={styles.chartRow}>
                     <div className={styles.chartRowLabel}>{item.category}</div>
                     <div className={styles.chartBarBackground}>
                       <div className={styles.chartBarFill} style={{ width: `${width}%` }} />
                     </div>
                     <div className={styles.chartRowValue}>{item.value}</div>
                   </div>
                 );
               }) : <p>No data</p>}
             </article>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AuthorityDashboard;
