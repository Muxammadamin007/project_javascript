import { NavLink, Outlet } from "react-router-dom";

const NAV = [
  { to: "/", label: "Hub", end: true },
  { to: "/node-server", label: "Server" },
  { to: "/grade-calculator", label: "Calculator" },
  { to: "/exercises", label: "Exercises" },
  { to: "/portfolio", label: "Portfolio" }
];

function Layout() {
  return (
    <div className="shell">
      <div className="topline">
        <span>Week 14.2 · Node.js</span>
        <span>Gachon University · Web Programming</span>
        <span className="topline-live">
          <span className="live-dot" aria-hidden="true" />
          Static demo
        </span>
      </div>

      <header className="site-head">
        <NavLink to="/" className="brand" aria-label="Week 14.2 hub">
          14.2<span>/</span>
        </NavLink>

        <nav className="site-nav" aria-label="Main navigation">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? " is-active" : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="stage">
        <Outlet />
      </main>

      <footer className="site-foot">
        <span>Week 14.2 · Node.js tasks</span>
        <span>Node.js · React · fs · http</span>
        <span>Built for the API integration week</span>
      </footer>
    </div>
  );
}

export default Layout;
