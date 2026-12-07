import { NavLink, Outlet } from "react-router-dom";
import { GITHUB_PROFILE, GITHUB_USERNAME } from "./config";

const NAV = [
  { to: "/", label: "Brief", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/notes", label: "Exercises" },
  { to: "/explorer", label: "Explorer" },
  { to: "/about", label: "About" }
];

function Layout() {
  return (
    <div className="shell">
      <div className="topline">
        <span>Week 14.1 · GitHub REST API</span>
        <span>Gachon University · Web Programming</span>
        <span className="topline-live">
          <span className="live-dot" aria-hidden="true" /> Live data
        </span>
      </div>

      <header className="site-head">
        <NavLink to="/" className="brand" aria-label="Week 14.1 home">
          14.1<span>/</span>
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

        <a
          href={GITHUB_PROFILE}
          className="github-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          @{GITHUB_USERNAME} ↗
        </a>
      </header>

      <main className="stage">
        <Outlet />
      </main>

      <footer className="site-foot">
        <span>Week 14.1 · GitHub API portfolio</span>
        <span>React · React Router · Vite</span>
        <span>Data from api.github.com</span>
      </footer>
    </div>
  );
}

export default Layout;
