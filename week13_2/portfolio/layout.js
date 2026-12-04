/* ============================================================
   Layout — shared NavBar + Footer around every route.
   NavLink adds the .active class automatically (requirement).
   ============================================================ */

(function () {
  "use strict";

  var html = htm.bind(React.createElement);
  var RR = window.ReactRouterDOM;
  var NavLink = RR.NavLink;
  var Link = RR.Link;
  var Outlet = RR.Outlet;

  var DATA = window.PORTFOLIO_DATA;

  function navClass(isActive) {
    return isActive ? "active" : "";
  }

  function Navbar() {
    return html`
      <header className="topbar">
        <${Link} to="/" className="logo">
          <span className="logo-mark">M.</span>
          <span className="logo-text">MUKHAMMADAMIN / PORTFOLIO</span>
        <//>

        <nav className="nav-links" aria-label="Main navigation">
          <${NavLink} to="/" end className=${function (s) { return navClass(s.isActive); }}>Home<//>
          <${NavLink} to="/about" className=${function (s) { return navClass(s.isActive); }}>About<//>
          <${NavLink} to="/projects" className=${function (s) { return navClass(s.isActive); }}>Projects<//>
          <${NavLink} to="/contact" className=${function (s) { return navClass(s.isActive); }}>Contact<//>
        </nav>

        <div className="nav-status">
          <span className="status-dot"></span>
          AVAILABLE TO LEARN
        </div>
      </header>
    `;
  }

  function Footer() {
    var year = new Date().getFullYear();
    return html`
      <footer className="app-footer">
        <span>© ${year} ${DATA.profile.fullName.toUpperCase()}</span>
        <div className="links">
          <a href=${DATA.profile.github} target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
          <a href=${DATA.profile.instagram} target="_blank" rel="noopener noreferrer">INSTAGRAM ↗</a>
        </div>
        <span>BUILT WITH REACT ROUTER.</span>
      </footer>
    `;
  }

  function Layout() {
    return html`
      <div className="container">
        <${Navbar} />
        <main className="app-main">
          <${Outlet} />
        </main>
        <${Footer} />
      </div>
    `;
  }

  window.Layout = Layout;
})();
