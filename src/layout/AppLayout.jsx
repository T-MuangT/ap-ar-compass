import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  ['Dashboard', '/dashboard'],
  ['Invoices', '/invoices'],
  ['Payments', '/payments'],
  ['Suppliers', '/suppliers'],
  ['Vendors', '/vendors'],
  ['Reports', '/reports'],
  ['Audit Logs', '/audit-logs'],
  ['Users', '/users'],
  ['Profile', '/profile'],
  ['AI Chat', '/chat-assistant'],
];

export default function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block brand-block-sidebar">
          <img src="/logo-ar-ap-compass.png" alt="AR/AP Compass Logo" className="brand-logo" />
          <div>
            <h2>AP/AR Compass</h2>
            <p>Finance Operations Workspace</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-content">
        <header className="topbar card topbar-card">
          <div className="topbar-brand">
            <img src="/logo-ar-ap-compass.png" alt="AR/AP Compass Logo" className="topbar-logo" />
            <div>
              <strong>AP/AR Compass</strong>
              <p>Agentic AI system for account management (AP/AR)</p>
            </div>
          </div>
        </header>
        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
