
export default function Sidebar({
  activePage,
  setActivePage,
  sidebarOpen,
  setSidebarOpen
}) {
  const menuItems = [
    { name: "Dashboard", icon: "▦", section: "OVERVIEW" },
    { name: "Projects", icon: "▤", section: "MANAGEMENT" },
    { name: "Clients", icon: "♙", section: "MANAGEMENT" },
    { name: "Quotes", icon: "▧", section: "MANAGEMENT" },
    { name: "Settings", icon: "⚙", section: "PREFERENCES" }
  ];

  function handleNavigation(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  let currentSection = "";

  const menuElements = menuItems.map((item) => {
    const showSection = currentSection !== item.section;
    currentSection = item.section;

    return (
      <div key={item.name}>
        {showSection && (
          <p className="sidebar-section-label">
            {item.section}
          </p>
        )}

        <button
          className={activePage === item.name ? "active" : ""}
          onClick={() => handleNavigation(item.name)}
          aria-current={activePage === item.name ? "page" : undefined}
        >
          <span className="nav-icon" aria-hidden="true">
            {item.icon}
          </span>

          <span>{item.name}</span>

          {activePage === item.name && (
            <span className="nav-indicator"></span>
          )}
        </button>
      </div>
    );
  });

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">P</div>

        <div>
          <h2>PrintFlow</h2>
          <span>BUSINESS MANAGER</span>
        </div>
      </div>

      <div className="sidebar-workspace">
        <span className="workspace-dot"></span>
        <span>Workspace</span>
      </div>

      <nav className="sidebar-nav">
        {menuElements}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-icon">P</div>
        <div>
          <strong>PrintFlow</strong>
          <span>Manage. Create. Grow.</span>
        </div>
      </div>
    </aside>
  );
}
