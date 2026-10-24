
import { useState } from "react";

type IconName =
  | "dashboard"
  | "users"
  | "building"
  | "customers"
  | "work"
  | "tasks"
  | "attendance"
  | "payroll"
  | "reports"
  | "settings"
  | "search"
  | "bell"
  | "chevron"
  | "arrow"
  | "clock"
  | "check"
  | "menu"
  | "plus"
  | "calendar"
  | "more"
  | "close";

function Icon({
  name,
  size = 18,
}: {
  name: IconName;
  size?: number;
}) {
  const paths: Record<IconName, string> = {
    dashboard: "M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z",
    users: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
    building: "M3 21h18 M5 21V5l7-3 7 3v16 M9 9h1 M14 9h1 M9 13h1 M14 13h1 M10 21v-4h4v4",
    customers: "M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 8h4 M19 6v4",
    work: "M3 7h18v14H3z M7 7V4h10v3 M3 12h18 M10 12v2h4v-2",
    tasks: "m4 12 4 4L20 4 M4 4h7 M4 20h16",
    attendance: "M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z M8 15h3",
    payroll: "M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    reports: "M3 3v18h18 M8 16V9 M13 16V5 M18 16v-4",
    settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.76.36l-.07.05h-3.4l-.05-.07a1.7 1.7 0 0 0-1.77-.35l-.07.03-2.94-1.7.02-.09A1.7 1.7 0 0 0 7.86 16l-.05-.07v-3.4l.07-.05a1.7 1.7 0 0 0 .35-1.77l-.03-.07 1.7-2.94.09.02a1.7 1.7 0 0 0 1.76-.35l.07-.06h3.4l.05.07a1.7 1.7 0 0 0 1.77.35l.07-.03 2.94 1.7-.02.09a1.7 1.7 0 0 0 .35 1.76l.06.07v3.4z",
    search: "m20 20-4.5-4.5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z",
    bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4",
    chevron: "m7 10 5 5 5-5",
    arrow: "M7 17 17 7 M7 7h10v10",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20 M12 6v6l4 2",
    check: "m5 12 4 4L19 6",
    menu: "M4 6h16 M4 12h16 M4 18h16",
    plus: "M12 5v14 M5 12h14",
    calendar: "M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z",
    more: "M5 12h.01 M12 12h.01 M19 12h.01",
    close: "M18 6 6 18 M6 6l12 12",
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

const navigation: { label: string; icon: IconName; group: string }[] = [
  { label: "Dashboard", icon: "dashboard", group: "Overview" },
  { label: "Employees", icon: "users", group: "People & resources" },
  { label: "Departments", icon: "building", group: "People & resources" },
  { label: "Customers", icon: "customers", group: "People & resources" },
  { label: "Work orders", icon: "work", group: "Operations" },
  { label: "Tasks", icon: "tasks", group: "Operations" },
  { label: "Attendance", icon: "attendance", group: "Operations" },
  { label: "Payroll", icon: "payroll", group: "Finance" },
  { label: "Reports", icon: "reports", group: "Finance" },
];

const sampleOrders = [
  { id: "WO-2026-014", customer: "Precision Components Ltd.", job: "CNC shaft machining", due: "12 Oct 2026", progress: 78, status: "In progress" },
  { id: "WO-2026-013", customer: "Apex Industrial Works", job: "Steel bracket fabrication", due: "13 Oct 2026", progress: 52, status: "In progress" },
  { id: "WO-2026-012", customer: "Vertex Engineering", job: "Custom gear assembly", due: "14 Oct 2026", progress: 100, status: "Completed" },
  { id: "WO-2026-011", customer: "MechNova Industries", job: "Component finishing", due: "15 Oct 2026", progress: 24, status: "Pending" },
];

const activities = [
  { initials: "AK", name: "Amit Kulkarni", action: "updated work order", detail: "WO-2026-014", time: "10 min ago", color: "lavender" },
  { initials: "SP", name: "Sneha Patil", action: "completed a task in", detail: "Steel bracket fabrication", time: "32 min ago", color: "peach" },
  { initials: "RV", name: "Rahul Verma", action: "created a work order", detail: "WO-2026-015", time: "1 hour ago", color: "mint" },
];

function StatusBadge({ status }: { status: string }) {
  const className =
    status === "Completed"
      ? "status status-completed"
      : status === "In progress"
        ? "status status-progress"
        : "status status-pending";

  return <span className={className}>{status}</span>;
}

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredOrders = sampleOrders.filter((order) =>
    `${order.id} ${order.customer} ${order.job} ${order.status}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const today = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">W</div>
          <div className="brand-copy">
            <span className="brand-name">WorkForge</span>
            <span className="brand-subtitle">WORKFORCE & OPERATIONS</span>
          </div>
          <button
            className="icon-button sidebar-close"
            aria-label="Close navigation"
            onClick={() => setSidebarOpen(false)}
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">R</div>
          <div className="workspace-copy">
            <strong>REW Management</strong>
            <span>Management workspace</span>
          </div>
          <Icon name="chevron" size={16} />
        </div>

        <nav className="navigation" aria-label="Main navigation">
          {["Overview", "People & resources", "Operations", "Finance"].map(
            (group) => {
              const items = navigation.filter((item) => item.group === group);
              if (!items.length) return null;

              return (
                <div className="nav-group" key={group}>
                  <p className="nav-heading">{group}</p>
                  {items.map((item) => (
                    <button
                      key={item.label}
                      className={`nav-item ${activePage === item.label ? "nav-item-active" : ""}`}
                      onClick={() => {
                        setActivePage(item.label);
                        setSidebarOpen(false);
                      }}
                    >
                      <Icon name={item.icon} size={18} />
                      <span>{item.label}</span>
                      {item.label === "Tasks" && (
                        <span className="nav-count">8</span>
                      )}
                    </button>
                  ))}
                </div>
              );
            },
          )}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <Icon name="building" size={18} />
            </div>
            <strong>Need a hand?</strong>
            <p>Your workspace, all in one place.</p>
            <button onClick={() => setActivePage("Help & support")}>
              Help & support <Icon name="arrow" size={14} />
            </button>
          </div>

          <button
            className={`nav-item settings-link ${activePage === "Settings" ? "nav-item-active" : ""}`}
            onClick={() => setActivePage("Settings")}
          >
            <Icon name="settings" />
            <span>Settings</span>
          </button>

          <div className="sidebar-user">
            <div className="user-avatar">RG</div>
            <div className="sidebar-user-copy">
              <strong>REW Admin</strong>
              <span>Administrator</span>
            </div>
            <button
              className="icon-button"
              aria-label="User options"
              onClick={() => setActivePage("Profile")}
            >
              <Icon name="more" />
            </button>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu"
              aria-label="Open navigation"
              onClick={() => setSidebarOpen(true)}
            >
              <Icon name="menu" size={21} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <span className="breadcrumb-divider">/</span>
              <strong>{activePage}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <label className="search-box">
              <Icon name="search" size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search work orders..."
                aria-label="Search work orders"
              />
              <kbd>⌘ K</kbd>
            </label>
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Icon name="bell" size={19} />
                <span className="notification-dot" />
              </button>
              {showNotifications && (
                <div className="notification-popover">
                  <strong>Notifications</strong>
                  <p>You’re all caught up with this demo workspace.</p>
                  <button onClick={() => setShowNotifications(false)}>
                    Close
                  </button>
                </div>
              )}
            </div>
            <div className="topbar-profile">
              <div className="user-avatar">RG</div>
              <div>
                <strong>REW Admin</strong>
                <span>Administrator</span>
              </div>
              <Icon name="chevron" size={15} />
            </div>
          </div>
        </header>

        {activePage === "Dashboard" ? (
          <div className="page-content">
            <section className="welcome-section">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  YOUR WORKSPACE AT A GLANCE
                </div>
                <h1>Good morning, Admin <span>✳</span></h1>
                <p className="welcome-subtitle">
                  Here’s what’s happening across your operations today.
                </p>
              </div>
              <div className="welcome-date">
                <Icon name="calendar" size={17} />
                {today}
              </div>
            </section>

            <div className="demo-notice">
              <span className="demo-notice-dot" />
              Preview mode — all figures and work orders below are sample data.
            </div>

            <section className="stats-grid" aria-label="Workspace summary">
              <article className="stat-card">
                <div className="stat-top">
                  <span className="stat-label">Total employees</span>
                  <span className="stat-icon stat-icon-blue">
                    <Icon name="users" size={19} />
                  </span>
                </div>
                <div className="stat-value">48</div>
                <div className="stat-footer">
                  <span className="stat-note">Across all departments</span>
                </div>
                <div className="stat-bottom-line line-blue" />
              </article>

              <article className="stat-card">
                <div className="stat-top">
                  <span className="stat-label">Active work orders</span>
                  <span className="stat-icon stat-icon-violet">
                    <Icon name="work" size={19} />
                  </span>
                </div>
                <div className="stat-value">12</div>
                <div className="stat-footer">
                  <span className="stat-note">4 due this week</span>
                </div>
                <div className="stat-bottom-line line-violet" />
              </article>

              <article className="stat-card">
                <div className="stat-top">
                  <span className="stat-label">Tasks in progress</span>
                  <span className="stat-icon stat-icon-amber">
                    <Icon name="clock" size={19} />
                  </span>
                </div>
                <div className="stat-value">08</div>
                <div className="stat-footer">
                  <span className="stat-note">Across active work orders</span>
                </div>
                <div className="stat-bottom-line line-amber" />
              </article>

              <article className="stat-card">
                <div className="stat-top">
                  <span className="stat-label">Completed this month</span>
                  <span className="stat-icon stat-icon-green">
                    <Icon name="check" size={20} />
                  </span>
                </div>
                <div className="stat-value">36</div>
                <div className="stat-footer">
                  <span className="stat-note">Sample completed work orders</span>
                </div>
                <div className="stat-bottom-line line-green" />
              </article>
            </section>

            <section className="middle-grid">
              <article className="panel progress-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Work overview</h2>
                    <p>Progress across current work orders</p>
                  </div>
                  <button className="text-button" onClick={() => setActivePage("Work orders")}>
                    View all <Icon name="arrow" size={15} />
                  </button>
                </div>

                <div className="overview-total">
                  <div>
                    <span className="muted-label">Overall completion</span>
                    <div className="overview-number">68<span>%</span></div>
                  </div>
                  <span className="overview-pill">Illustrative</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: "68%" }} />
                </div>

                <div className="progress-legend">
                  <span><i className="legend-dot dot-blue" />Completed <strong>24</strong></span>
                  <span><i className="legend-dot dot-amber" />In progress <strong>12</strong></span>
                  <span><i className="legend-dot dot-grey" />Pending <strong>8</strong></span>
                </div>

                <div className="overview-divider" />

                <div className="department-heading">
                  <h3>Department workload</h3>
                  <span>Sample distribution</span>
                </div>

                <div className="department-row">
                  <div className="department-info">
                    <span>CNC Machining</span>
                    <strong>78%</strong>
                  </div>
                  <div className="mini-track"><div className="mini-fill fill-blue" style={{ width: "78%" }} /></div>
                </div>
                <div className="department-row">
                  <div className="department-info">
                    <span>Fabrication</span>
                    <strong>62%</strong>
                  </div>
                  <div className="mini-track"><div className="mini-fill fill-violet" style={{ width: "62%" }} /></div>
                </div>
                <div className="department-row">
                  <div className="department-info">
                    <span>Assembly</span>
                    <strong>45%</strong>
                  </div>
                  <div className="mini-track"><div className="mini-fill fill-green" style={{ width: "45%" }} /></div>
                </div>
              </article>

              <article className="panel activity-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Recent activity</h2>
                    <p>A snapshot of recent team updates</p>
                  </div>
                  <button className="icon-button subtle-button" aria-label="More activity options">
                    <Icon name="more" />
                  </button>
                </div>

                <div className="activity-list">
                  {activities.map((activity, index) => (
                    <div className="activity-item" key={activity.name}>
                      <div className={`activity-avatar avatar-${activity.color}`}>
                        {activity.initials}
                      </div>
                      <div className="activity-copy">
                        <p><strong>{activity.name}</strong> {activity.action}</p>
                        <span className="activity-detail">{activity.detail}</span>
                        <span className="activity-time">
                          <Icon name="clock" size={12} /> {activity.time}
                        </span>
                      </div>
                      {index === 0 && <span className="activity-unread" />}
                    </div>
                  ))}
                </div>

                <button className="activity-footer" onClick={() => setActivePage("Reports")}>
                  View activity reports <Icon name="arrow" size={15} />
                </button>
              </article>
            </section>

            <section className="panel orders-panel">
              <div className="panel-heading orders-heading">
                <div>
                  <h2>Recent work orders</h2>
                  <p>Keep an eye on your latest jobs and their progress.</p>
                </div>
                <button className="primary-button" onClick={() => setActivePage("Work orders")}>
                  <Icon name="plus" size={17} /> Work orders
                </button>
              </div>

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Work order</th>
                      <th>Customer</th>
                      <th>Job description</th>
                      <th>Due date</th>
                      <th>Progress</th>
                      <th>Status</th>
                      <th><span className="sr-only">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td><span className="order-id">{order.id}</span></td>
                        <td><span className="table-primary">{order.customer}</span></td>
                        <td>{order.job}</td>
                        <td><span className="due-date"><Icon name="calendar" size={14} />{order.due}</span></td>
                        <td>
                          <div className="table-progress">
                            <div className="mini-track">
                              <div
                                className={`mini-fill ${order.progress === 100 ? "fill-green" : "fill-blue"}`}
                                style={{ width: `${order.progress}%` }}
                              />
                            </div>
                            <span>{order.progress}%</span>
                          </div>
                        </td>
                        <td><StatusBadge status={order.status} /></td>
                        <td>
                          <button
                            className="icon-button row-more"
                            aria-label={`More options for ${order.id}`}
                            onClick={() => setActivePage("Work orders")}
                          >
                            <Icon name="more" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={7} className="empty-state">
                          No sample work orders match “{search}”.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="table-footer">
                Showing {filteredOrders.length} of {sampleOrders.length} sample work orders
                <button className="text-button" onClick={() => setActivePage("Work orders")}>
                  Explore work orders <Icon name="arrow" size={15} />
                </button>
              </div>
            </section>

            <footer className="page-footer">
              <span>© 2026 WorkForge</span>
              <span>Integrated Workforce & Operations Management</span>
              <span className="footer-status"><i /> UI preview</span>
            </footer>
          </div>
        ) : (
          <div className="placeholder-page">
            <div className="placeholder-icon">
              <Icon
                name={
                  navigation.find((item) => item.label === activePage)?.icon ??
                  "settings"
                }
                size={28}
              />
            </div>
            <span className="placeholder-eyebrow">WORKFORGE WORKSPACE</span>
            <h1>{activePage}</h1>
            <p>
              This section is part of the planned WorkForge management
              application. Its functionality will be implemented in a later
              development phase.
            </p>
            <button
              className="primary-button"
              onClick={() => setActivePage("Dashboard")}
            >
              <Icon name="dashboard" size={17} /> Back to dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
