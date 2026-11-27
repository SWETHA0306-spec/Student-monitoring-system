import { useEffect, useMemo, useState } from "react";

const stages = ["All students", "Ready", "On track", "Needs attention"];

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function App() {
  const [students, setStudents] = useState([]);
  const [summary, setSummary] = useState(null);
  const [activeStage, setActiveStage] = useState("All students");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const today = new Date();
  const academicStartYear = today.getMonth() >= 7 ? today.getFullYear() : today.getFullYear() - 1;
  const academicYear = `${academicStartYear}–${String(academicStartYear + 1).slice(-2)}`;
  const todayLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(today).toUpperCase();

  useEffect(() => {
    Promise.all([
      fetch("/api/students").then((response) => {
        if (!response.ok) throw new Error("Could not load student records.");
        return response.json();
      }),
      fetch("/api/dashboard/summary").then((response) => {
        if (!response.ok) throw new Error("Could not load dashboard metrics.");
        return response.json();
      }),
    ])
      .then(([studentData, summaryData]) => {
        setStudents(studentData);
        setSummary(summaryData);
      })
      .catch((loadError) => setError(loadError.message));
  }, []);

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return students.filter((student) => {
      const matchesSearch =
        !query ||
        [student.name, student.department, student.email]
          .some((value) => value.toLowerCase().includes(query));
      const matchesStage =
        activeStage === "All students" || student.status === activeStage;
      return matchesSearch && matchesStage;
    });
  }, [activeStage, search, students]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Orbit home">
          <span className="brand-mark">o</span>
          <span>orbit<span className="brand-period">.</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switcher">
          <span className="workspace-icon">N</span>
          Northstar University
          <span className="chevron">⌄</span>
        </button>
        <nav className="navigation" aria-label="Main navigation">
          <a className="nav-item active" href="#overview"><span>◫</span> Overview</a>
          <a className="nav-item" href="#students"><span>♧</span> Students <span className="nav-count">{students.length || "—"}</span></a>
          <a className="nav-item" href="#insights"><span>◷</span> AI insights <span className="nav-new">NEW</span></a>
          <a className="nav-item" href="#reports"><span>▤</span> Reports</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✳</div>
            <strong>Need a hand?</strong>
            <p>Explore the quick guide to get the most out of Orbit.</p>
            <a href="#guide">View quick guide <span>↗</span></a>
          </div>
          <button className="profile">
            <span className="profile-avatar">AM</span>
            <span className="profile-copy"><strong>Alex Morgan</strong><small>Placement officer</small></span>
            <span className="chevron">···</span>
          </button>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumbs">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-actions">
            <span className="term-pill">            <span className="live-dot" /> {academicYear} Academic year</span>
            <button className="icon-button" aria-label="Notifications">♧<i /></button>
            <span className="top-avatar">AM</span>
          </div>
        </header>

        <section className="page-heading">
          <div>
            <p className="eyebrow">{todayLabel}</p>
            <h1>Good morning, Alex <span>✦</span></h1>
            <p className="subtitle">Here’s what’s happening with your students today.</p>
          </div>
          <button className="export-button" onClick={() => window.print()}><span>↥</span> Export report</button>
        </section>

        {error && <div className="error-banner" role="alert">{error} Make sure the Java API is running on port 8080.</div>}

        <section className="metrics-grid" aria-label="Placement summary">
          <Metric label="Students monitored" value={summary?.totalStudents ?? "—"} note="Across all departments" icon="♧" tone="blue" />
          <Metric label="Placement ready" value={summary ? `${summary.readyPercentage}%` : "—"} note={summary ? `${summary.readyStudents} students ready to go` : "Readiness score ≥ 75"} icon="↗" tone="green" />
          <Metric label="Need attention" value={summary?.needsAttention ?? "—"} note="Could use a little support" icon="⌁" tone="orange" />
          <Metric label="Applications sent" value={summary?.applicationsSent ?? "—"} note="This academic year" icon="▣" tone="purple" />
        </section>

        <section className="insight-banner" id="insights">
          <div className="sparkle">✳</div>
          <div className="insight-copy">
            <div className="insight-title">Your AI placement pulse <span>EARLY ACCESS</span></div>
            <p>{summary?.topInsight ?? "Loading this week’s student progress insights…"}</p>
          </div>
          <a href="#students" className="insight-link">Explore insights <span>→</span></a>
        </section>

        <section className="content-grid">
          <div className="panel students-panel" id="students">
            <div className="panel-heading">
              <div><h2>Student progress</h2><p>A live look at placement readiness across your cohort.</p></div>
              <button className="text-button">View all <span>→</span></button>
            </div>
            <div className="table-controls">
              <div className="tabs" role="tablist" aria-label="Filter students">
                {stages.map((stage) => (
                  <button
                    className={`tab ${activeStage === stage ? "selected" : ""}`}
                    key={stage}
                    onClick={() => setActiveStage(stage)}
                    role="tab"
                    aria-selected={activeStage === stage}
                  >
                    {stage}
                    {stage === "Needs attention" && summary?.needsAttention > 0 && <span className="tab-badge">{summary.needsAttention}</span>}
                  </button>
                ))}
              </div>
              <label className="search-box">
                <span>⌕</span>
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search students..." />
                <kbd>⌘ K</kbd>
              </label>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>STUDENT</th><th>DEPARTMENT</th><th>READINESS</th><th>APPLICATIONS</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td><div className="student-cell"><span className={`student-avatar avatar-${student.avatarColor}`}>{initials(student.name)}</span><span><strong>{student.name}</strong><small>{student.email}</small></span></div></td>
                      <td>{student.department}</td>
                      <td><div className="readiness-cell"><div className="progress-track"><span style={{ width: `${student.readinessScore}%` }} /></div><strong>{student.readinessScore}%</strong></div></td>
                      <td>{student.applicationsSent} <span className="muted">sent</span></td>
                      <td><span className={`status status-${student.status.toLowerCase().replaceAll(" ", "-")}`}><i />{student.status}</span></td>
                      <td><button className="row-menu" aria-label={`More actions for ${student.name}`}>···</button></td>
                    </tr>
                  ))}
                  {!filteredStudents.length && <tr><td className="empty-row" colSpan="6">{error ? "Start the backend to load student records." : "No students match this filter."}</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="panel-footer"><span>Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students</span><button className="pagination-button" disabled>← Previous</button><button className="pagination-button next">Next →</button></div>
          </div>

          <aside className="panel activity-panel">
            <div className="panel-heading"><div><h2>Weekly activity</h2><p>Student engagement this week</p></div><button className="more-button" aria-label="More activity options">···</button></div>
            <div className="activity-chart" aria-label="Weekly student engagement chart">
              {[["M", 43], ["T", 68], ["W", 54], ["T", 82], ["F", 61], ["S", 30], ["S", 18]].map(([day, height], index) => (
                <div className="chart-column" key={`${day}-${index}`}><div className={`bar ${index === 3 ? "bar-highlight" : ""}`} style={{ height: `${height}%` }} /><span>{day}</span></div>
              ))}
            </div>
            <div className="activity-summary"><strong>+18.6%</strong><span>vs. last week</span><div className="mini-sparkline">⌁⌁⌁</div></div>
            <div className="activity-divider" />
            <div className="activity-note"><span className="note-icon">✳</span><p><strong>Engagement is up!</strong><br />More students completed their profile this week.</p></div>
          </aside>
        </section>
        <footer className="page-footer">Made for brighter futures <span>✦</span><span className="footer-right">Orbit Placement Monitor · Demo data</span></footer>
      </main>
    </div>
  );
}

function Metric({ label, value, note, icon, tone }) {
  return (
    <article className="metric-card">
      <div className="metric-top"><span>{label}</span><span className={`metric-icon ${tone}`}>{icon}</span></div>
      <strong className="metric-value">{value}</strong>
      <span className="metric-note">{note}</span>
    </article>
  );
}

export default App;
