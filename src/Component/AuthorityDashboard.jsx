import React, { useMemo, useState } from "react";
import styles from "./AuthorityDashboard.module.css";

const mockComplaints = [
  {
    id: "C-1001",
    title: "Street light outage",
    category: "Infrastructure",
    location: "Sector 12",
    citizen: "Karan",
    status: "Pending",
    priority: "High",
    date: "2026-03-17",
  },
  {
    id: "C-1002",
    title: "Garbage pile near market",
    category: "Sanitation",
    location: "Market Road",
    citizen: "Priya",
    status: "In Progress",
    priority: "Medium",
    date: "2026-03-16",
  },
  {
    id: "C-1003",
    title: "Illegal construction",
    category: "Urban Planning",
    location: "Zone 4",
    citizen: "Ramesh",
    status: "Resolved",
    priority: "High",
    date: "2026-03-14",
  },
  {
    id: "C-1004",
    title: "Water leakage",
    category: "Water",
    location: "Sector 7",
    citizen: "Anita",
    status: "Pending",
    priority: "Low",
    date: "2026-03-18",
  },
  {
    id: "C-1005",
    title: "Noise pollution",
    category: "Environment",
    location: "Highway 11",
    citizen: "Sonia",
    status: "In Progress",
    priority: "High",
    date: "2026-03-15",
  },
];

const categories = [
  "Infrastructure",
  "Sanitation",
  "Urban Planning",
  "Water",
  "Environment",
];
const statuses = ["Pending", "In Progress", "Resolved"];
const priorities = ["Low", "Medium", "High"];

const AuthorityDashboard = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const filteredComplaints = useMemo(() => {
    return mockComplaints.filter((item) => {
      const matchesSearch =
        search.trim() === "" ||
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.title.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "" || item.status === statusFilter;
      const matchesCategory =
        categoryFilter === "" || item.category === categoryFilter;
      const matchesPriority =
        priorityFilter === "" || item.priority === priorityFilter;
      const matchesLocation =
        locationFilter.trim() === "" ||
        item.location.toLowerCase().includes(locationFilter.toLowerCase());
      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority &&
        matchesLocation
      );
    });
  }, [search, statusFilter, categoryFilter, priorityFilter, locationFilter]);

  const stats = useMemo(() => {
    const total = mockComplaints.length;
    const pending = mockComplaints.filter((i) => i.status === "Pending").length;
    const inProgress = mockComplaints.filter(
      (i) => i.status === "In Progress",
    ).length;
    const resolved = mockComplaints.filter(
      (i) => i.status === "Resolved",
    ).length;
    const highPriority = mockComplaints.filter(
      (i) => i.priority === "High",
    ).length;
    return { total, pending, inProgress, resolved, highPriority };
  }, []);

  const byCategory = useMemo(() => {
    return categories.map((cat) => ({
      category: cat,
      value: mockComplaints.filter((i) => i.category === cat).length,
    }));
  }, []);

  const byMonth = useMemo(() => {
    const monthMap = {};
    mockComplaints.forEach((c) => {
      const month = new Date(c.date).toLocaleString("default", {
        month: "short",
      });
      monthMap[month] = (monthMap[month] || 0) + 1;
    });
    return Object.entries(monthMap).map(([month, count]) => ({ month, count }));
  }, []);

  const statusDist = useMemo(() => {
    return statuses.map((s) => ({
      status: s,
      value: mockComplaints.filter((i) => i.status === s).length,
    }));
  }, []);

  const notifications = [
    {
      title: "New complaint received: C-1006",
      type: "New",
      desc: "Road block in Zone 2",
      time: "5m ago",
    },
    {
      title: "Urgent issue: C-1001",
      type: "Urgent",
      desc: "Street light outage flagged high",
      time: "12m ago",
    },
    {
      title: "Overdue complaint: C-1004",
      type: "Overdue",
      desc: "Pending for 3 days",
      time: "1h ago",
    },
  ];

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
              "Notifications",
              "Profile",
            ].map((item) => (
              <button key={item} className={styles.sidebarButton}>
                {item}
              </button>
            ))}
          </nav>
        </aside>

        <main className={styles.mainContent}>
          <section className={styles.cardsSection}>
            <div className={styles.cardsGrid}>
              {[
                {
                  label: "Total Complaints",
                  value: stats.total,
                  variant: "blue",
                },
                {
                  label: "Pending Complaints",
                  value: stats.pending,
                  variant: "amber",
                },
                {
                  label: "In Progress",
                  value: stats.inProgress,
                  variant: "indigo",
                },
                {
                  label: "Resolved Complaints",
                  value: stats.resolved,
                  variant: "green",
                },
                {
                  label: "High Priority Issues",
                  value: stats.highPriority,
                  variant: "rose",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className={`${styles.card} ${styles[`${card.variant}Card`]}`}
                >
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
                <select
                  className={styles.filterInput}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Status</option>
                  {statuses.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <select
                  className={styles.filterInput}
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="">All Category</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <select
                  className={styles.filterInput}
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                >
                  <option value="">All Priority</option>
                  {priorities.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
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
                    {[
                      "Complaint ID",
                      "Title",
                      "Category",
                      "Location",
                      "Citizen Name",
                      "Status",
                      "Priority",
                      "Date",
                      "Actions",
                    ].map((title) => (
                      <th key={title} className={styles.tableHeadCell}>
                        {title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredComplaints.length === 0 ? (
                    <tr>
                      <td colSpan={9} className={styles.emptyRow}>
                        No complaints match the filters
                      </td>
                    </tr>
                  ) : (
                    filteredComplaints.map((row) => (
                      <tr key={row.id} className={styles.tableRow}>
                        <td className={styles.tableCell}>{row.id}</td>
                        <td className={styles.tableCell}>{row.title}</td>
                        <td className={styles.tableCell}>{row.category}</td>
                        <td className={styles.tableCell}>{row.location}</td>
                        <td className={styles.tableCell}>{row.citizen}</td>
                        <td className={styles.tableCell}>
                          <span
                            className={`${styles.statusBadge} ${statusClass(row.status)}`}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className={styles.tableCell}>{row.priority}</td>
                        <td className={styles.tableCell}>{row.date}</td>
                        <td className={styles.tableCell}>
                          <div className={styles.actionRow}>
                            <button className={styles.actionBtn}>View</button>
                            <button className={styles.actionBtn}>Update</button>
                            <button className={styles.actionBtn}>Assign</button>
                          </div>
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
              {byCategory.map((item) => {
                const width =
                  (item.value /
                    Math.max(...byCategory.map((x) => x.value), 1)) *
                  100;
                return (
                  <div key={item.category} className={styles.chartRow}>
                    <div className={styles.chartRowLabel}>{item.category}</div>
                    <div className={styles.chartBarBackground}>
                      <div
                        className={styles.chartBarFill}
                        style={{ width: `${width}%` }}
                      />
                    </div>
                    <div className={styles.chartRowValue}>{item.value}</div>
                  </div>
                );
              })}
            </article>

            <article className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Monthly Complaints</h3>
              {byMonth.map((item) => {
                const score = Math.min((item.count / 5) * 100, 100);
                return (
                  <div key={item.month} className={styles.chartRow}>
                    <div className={styles.chartRowLabel}>{item.month}</div>
                    <div className={styles.chartBarBackground}>
                      <div
                        className={styles.chartBarFillIndigo}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                    <div className={styles.chartRowValue}>{item.count}</div>
                  </div>
                );
              })}
            </article>

            <article className={styles.chartCard}>
              <h3 className={styles.chartTitle}>Status Distribution</h3>
              {statusDist.map((item) => {
                const total = Math.max(mockComplaints.length, 1);
                const percent = ((item.value / total) * 100).toFixed(0);
                return (
                  <div
                    key={item.status}
                    className={`${styles.chartRow} ${styles.statusDistributionRow}`}
                  >
                    <span>{item.status}</span>
                    <span>
                      {item.value} ({percent}%)
                    </span>
                  </div>
                );
              })}
              <div className={styles.pieLikeBar}>
                {statusDist.map((item, index) => {
                  const tot = Math.max(mockComplaints.length, 1);
                  const width = (item.value / tot) * 100;
                  const segmentColor =
                    index === 0
                      ? styles.segmentAmber
                      : index === 1
                        ? styles.segmentIndigo
                        : styles.segmentGreen;
                  return (
                    <div
                      key={item.status}
                      className={`${styles.pieSegment} ${segmentColor}`}
                      style={{ width: `${width}%` }}
                    />
                  );
                })}
              </div>
            </article>
          </section>

          <section className={styles.notificationSection}>
            <h3 className={styles.notificationTitle}>Notifications</h3>
            <div className={styles.notificationList}>
              {notifications.map((note) => (
                <div key={note.title} className={styles.notificationCard}>
                  <div>
                    <p className={styles.notificationTitleText}>{note.title}</p>
                    <p className={styles.notificationDesc}>{note.desc}</p>
                  </div>
                  <span className={styles.notificationTime}>{note.time}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default AuthorityDashboard;
