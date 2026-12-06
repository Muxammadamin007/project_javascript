/* ============================================================
   Layout — masthead, active NavLinks, command palette, colophon.
   ============================================================ */

(function () {
  "use strict";

  var html = htm.bind(React.createElement);
  var RR = window.ReactRouterDOM;
  var NavLink = RR.NavLink;
  var Link = RR.Link;
  var Outlet = RR.Outlet;
  var useNavigate = RR.useNavigate;
  var useLocation = RR.useLocation;

  var DATA = window.PORTFOLIO_DATA;

  /* ---------- Command palette (⌘K / Ctrl+K) ---------- */

  function CommandPalette(props) {
    var open = props.open;
    var onClose = props.onClose;
    var navigate = useNavigate();

    var queryState = React.useState("");
    var query = queryState[0];
    var setQuery = queryState[1];

    var cursorState = React.useState(0);
    var cursor = cursorState[0];
    var setCursor = cursorState[1];

    var inputRef = React.useRef(null);

    var items = React.useMemo(function () {
      var base = [
        { label: "Home", hint: "Index", to: "/" },
        { label: "About", hint: "Profile", to: "/about" },
        { label: "Projects", hint: "Archive", to: "/projects" },
        { label: "Contact", hint: "Correspondence", to: "/contact" }
      ];

      DATA.projects.forEach(function (project) {
        base.push({
          label: project.title,
          hint: project.label + " · " + project.year,
          to: "/projects/" + project.id
        });
      });

      return base;
    }, []);

    var needle = query.trim().toLowerCase();
    var results = needle
      ? items.filter(function (item) {
          return (
            item.label.toLowerCase().indexOf(needle) !== -1 ||
            item.hint.toLowerCase().indexOf(needle) !== -1
          );
        })
      : items;

    React.useEffect(function () {
      if (!open) return;
      setQuery("");
      setCursor(0);
      var timer = setTimeout(function () {
        if (inputRef.current) inputRef.current.focus();
      }, 30);
      return function () { clearTimeout(timer); };
    }, [open]);

    React.useEffect(function () {
      if (!open) return;
      var previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return function () { document.body.style.overflow = previous; };
    }, [open]);

    React.useEffect(function () {
      if (cursor > results.length - 1) {
        setCursor(Math.max(0, results.length - 1));
      }
    }, [results.length, cursor]);

    function go(to) {
      onClose();
      navigate(to);
    }

    function handleKeyDown(event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setCursor(function (value) { return Math.min(value + 1, results.length - 1); });
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setCursor(function (value) { return Math.max(value - 1, 0); });
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (results[cursor]) go(results[cursor].to);
      } else if (event.key === "Escape") {
        onClose();
      }
    }

    if (!open) return null;

    return html`
      <div
        className="cmd-overlay"
        onMouseDown=${function (event) {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="cmd-panel" role="dialog" aria-modal="true" aria-label="Quick navigation">
          <div className="cmd-input-row">
            <span className="cmd-prompt">›</span>
            <input
              ref=${inputRef}
              className="cmd-input"
              value=${query}
              onChange=${function (event) { setQuery(event.target.value); }}
              onKeyDown=${handleKeyDown}
              placeholder="Jump to a page or project…"
              aria-label="Search pages and projects"
            />
            <span className="cmd-esc">ESC</span>
          </div>

          <ul className="cmd-list">
            ${results.length
              ? results.map(function (item, index) {
                  return html`
                    <li key=${item.to}>
                      <button
                        type="button"
                        className=${"cmd-item" + (index === cursor ? " is-active" : "")}
                        onMouseEnter=${function () { setCursor(index); }}
                        onClick=${function () { go(item.to); }}
                      >
                        <span className="cmd-item-label">${item.label}</span>
                        <span className="cmd-item-hint">${item.hint}</span>
                      </button>
                    </li>
                  `;
                })
              : html`<li className="cmd-empty">No matches for “${query}”.</li>`}
          </ul>

          <div className="cmd-foot">
            <span>↑↓ NAVIGATE</span>
            <span>↵ OPEN</span>
            <span>ESC CLOSE</span>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- Layout ---------- */

  function Layout() {
    var paletteState = React.useState(false);
    var paletteOpen = paletteState[0];
    var setPaletteOpen = paletteState[1];

    var location = useLocation();
    var profile = DATA.profile;

    React.useEffect(function () {
      function onKeyDown(event) {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          setPaletteOpen(function (value) { return !value; });
        }
        if (event.key === "Escape") {
          setPaletteOpen(false);
        }
      }

      window.addEventListener("keydown", onKeyDown);
      return function () { window.removeEventListener("keydown", onKeyDown); };
    }, []);

    React.useEffect(function () {
      setPaletteOpen(false);
    }, [location.pathname]);

    return html`
      <div className="shell">
        <header className="masthead">
          <div className="mast-top">
            <span>${profile.fullName}</span>
            <span>Portfolio — Vol. 02 / 2026</span>
            <span>${profile.university} · ${profile.location}</span>
          </div>

          <div className="mast-main">
            <${Link} to="/" className="mark" aria-label="Home">M<em>/</em>K<//>

            <nav className="mast-nav" aria-label="Main navigation">
              <${NavLink} to="/" end className="nav-link"><span className="nav-num">01</span>Home<//>
              <${NavLink} to="/about" className="nav-link"><span className="nav-num">02</span>About<//>
              <${NavLink} to="/projects" className="nav-link"><span className="nav-num">03</span>Projects<//>
              <${NavLink} to="/contact" className="nav-link"><span className="nav-num">04</span>Contact<//>
            </nav>

            <button
              type="button"
              className="cmd-trigger"
              onClick=${function () { setPaletteOpen(true); }}
              aria-haspopup="dialog"
            >
              <span className="cmd-key">⌘K</span>
              <span className="cmd-label">Index</span>
            </button>
          </div>
        </header>

        <main className="stage">
          <${Outlet} />
        </main>

        <footer className="colophon">
          <div className="colophon-grid">
            <div>
              <div className="brand">Khakimov<em>.</em></div>
              <p>${profile.tagline}</p>
            </div>

            <div>
              <span className="label">Elsewhere</span>
              <div className="colophon-links">
                <a href=${profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
                <a href=${profile.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                <a href=${"mailto:" + profile.email}>Email ↗</a>
              </div>
            </div>

            <div className="colophon-note">
              <span className="label">Colophon</span>
              Set in Instrument Serif & Space Grotesk.<br />
              Built with React 18 & React Router 6.<br />
              © ${new Date().getFullYear()} ${profile.fullName}.
            </div>
          </div>
        </footer>
      </div>

      <${CommandPalette}
        open=${paletteOpen}
        onClose=${function () { setPaletteOpen(false); }}
      />
    `;
  }

  window.Layout = Layout;
})();
