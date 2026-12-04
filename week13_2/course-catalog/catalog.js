/* ============================================================
   Course Catalog — React Router practice challenge
   Routes: / , /courses , /courses/:id , /about , *
   ============================================================ */

(function () {
  "use strict";

  var html = htm.bind(React.createElement);
  var RR = window.ReactRouterDOM;
  var NavLink = RR.NavLink;
  var Link = RR.Link;
  var Outlet = RR.Outlet;
  var useParams = RR.useParams;
  var useNavigate = RR.useNavigate;
  var useLocation = RR.useLocation;

  var COURSES = window.COURSES;

  function navClass(state) {
    return state.isActive ? "active" : "";
  }

  /* ---------- Layout ---------- */

  function Navbar() {
    return html`
      <header className="topbar">
        <${Link} to="/" className="logo">
          <span className="logo-mark">CC</span>
          <span className="logo-text">COURSE CATALOG</span>
        <//>

        <nav className="nav-links" aria-label="Main navigation">
          <${NavLink} to="/" end className=${navClass}>Home<//>
          <${NavLink} to="/courses" className=${navClass}>Courses<//>
          <${NavLink} to="/about" className=${navClass}>About<//>
        </nav>

        <div className="nav-status">
          <span className="status-dot"></span>
          5 COURSES
        </div>
      </header>
    `;
  }

  function Footer() {
    return html`
      <footer className="cat-footer">
        <span>© ${new Date().getFullYear()} COURSE CATALOG</span>
        <span>REACT ROUTER · WEEK 13.2</span>
        <a href="../../index13_1.html">← BACK TO TASK PAGE</a>
      </footer>
    `;
  }

  function Layout() {
    return html`
      <div className="container">
        <${Navbar} />
        <main>
          <${Outlet} />
        </main>
        <${Footer} />
      </div>
    `;
  }

  /* ---------- Home ---------- */

  function Home() {
    return html`
      <section className="cat-hero">
        <div>
          <p className="eyebrow-line">PRACTICE CHALLENGE · PAGE 13</p>
          <h1>Find your next<br />course<span>.</span></h1>
          <p className="lead">
            A small React application built with React Router v6. Browse five
            courses, open one for the full description, and notice that the URL
            changes without the page ever reloading.
          </p>

          <div className="cat-actions">
            <${Link} to="/courses" className="cat-btn primary">
              Browse courses <span className="arrow">↗</span>
            <//>
            <${Link} to="/about" className="cat-btn">
              About this app <span className="arrow">↘</span>
            <//>
          </div>
        </div>

        <div className="cat-panel">
          <span className="label">THIS APP · ROUTE MAP</span>
          <div className="row"><span className="k">/</span><span className="v">Home</span></div>
          <div className="row"><span className="k">/courses</span><span className="v">All courses</span></div>
          <div className="row"><span className="k">/courses/:id</span><span className="v">Course detail</span></div>
          <div className="row"><span className="k">/about</span><span className="v">About</span></div>
          <div className="row"><span className="k">*</span><span className="v">404 page</span></div>
        </div>
      </section>

      <section className="cat-section">
        <div className="cat-head">
          <div>
            <span className="index">01 — CATALOG</span>
            <h2>Five courses<span>.</span></h2>
          </div>
          <p className="hint">
            Every card links to <code>/courses/:id</code>, and the detail page
            reads the id with <code>useParams</code>.
          </p>
        </div>

        <div className="course-grid">
          ${COURSES.map(function (course) {
            return html`
              <${Link} to=${"/courses/" + course.id} className="course-card" key=${course.id}>
                <div>
                  <div className="top">
                    <span className="code">${course.code}</span>
                    <span className="credits">${course.credits} CREDITS</span>
                  </div>
                  <h3>${course.title}</h3>
                  <p className="instructor">${course.instructor}</p>
                </div>
                <div className="bottom">
                  <span>${course.level.toUpperCase()} · ${course.semester.toUpperCase()}</span>
                  <span className="open">VIEW ↗</span>
                </div>
              <//>
            `;
          })}
        </div>
      </section>
    `;
  }

  /* ---------- Courses list ---------- */

  function Courses() {
    return html`
      <section className="cat-section" style=${{ paddingTop: "88px" }}>
        <div className="cat-head">
          <div>
            <span className="index">02 — COURSES</span>
            <h2>All courses<span>.</span></h2>
          </div>
          <p className="hint">
            ${COURSES.length} courses this semester. Open any card for the full
            description, schedule and topics.
          </p>
        </div>

        <div className="course-grid">
          ${COURSES.map(function (course) {
            return html`
              <${Link} to=${"/courses/" + course.id} className="course-card" key=${course.id}>
                <div>
                  <div className="top">
                    <span className="code">${course.code}</span>
                    <span className="credits">${course.credits} CREDITS</span>
                  </div>
                  <h3>${course.title}</h3>
                  <p className="instructor">${course.instructor}</p>
                </div>
                <div className="bottom">
                  <span>${course.level.toUpperCase()} · ${course.semester.toUpperCase()}</span>
                  <span className="open">VIEW ↗</span>
                </div>
              <//>
            `;
          })}
        </div>
      </section>
    `;
  }

  /* ---------- Course detail ---------- */

  function CourseDetail() {
    var params = useParams();
    var navigate = useNavigate();
    var course = COURSES.find(function (item) {
      return String(item.id) === String(params.id);
    });

    if (!course) {
      return html`
        <section className="cat-404">
          <div>
            <div className="code">404</div>
            <h1>Course not found.</h1>
            <p>
              No course has the id <strong>${params.id}</strong>. The catalog only
              has five entries.
            </p>
            <${Link} to="/courses" className="cat-btn primary">
              Back to courses <span className="arrow">↗</span>
            <//>
          </div>
        </section>
      `;
    }

    return html`
      <section>
        <div className="detail-top">
          <button type="button" className="pill-btn" onClick=${function () { navigate(-1); }}>
            ← BACK
          </button>
          <${Link} to="/courses" className="pill-btn">ALL COURSES ↗<//>
        </div>

        <div className="course-detail">
          <div>
            <p className="eyebrow-line">${course.code} · ${course.level.toUpperCase()}</p>
            <h1>${course.title}</h1>

            <div className="meta-line">
              <span>${course.instructor}</span>
              <span>${course.credits} credits</span>
              <span>${course.semester}</span>
            </div>

            <p className="body">${course.description}</p>

            <ul className="topic-list">
              ${course.topics.map(function (topic) {
                return html`<li key=${topic}>${topic}</li>`;
              })}
            </ul>
          </div>

          <aside>
            <div className="info-box">
              <span className="label">COURSE INFO</span>
              <div className="row"><span className="k">CODE</span><span className="v">${course.code}</span></div>
              <div className="row"><span className="k">INSTRUCTOR</span><span className="v">${course.instructor}</span></div>
              <div className="row"><span className="k">CREDITS</span><span className="v">${course.credits}</span></div>
              <div className="row"><span className="k">LEVEL</span><span className="v">${course.level}</span></div>
            </div>

            <div className="info-box">
              <span className="label">WHEN & WHERE</span>
              <div className="row"><span className="k">SCHEDULE</span><span className="v">${course.schedule}</span></div>
              <div className="row"><span className="k">ROOM</span><span className="v">${course.room}</span></div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  /* ---------- About ---------- */

  function About() {
    return html`
      <section className="about-cat">
        <p className="eyebrow-line">03 — ABOUT</p>
        <h1>A tiny catalog,<br />fully routed<span>.</span></h1>

        <p>
          This app is the Week 13.2 practice challenge: a React application with
          a home page, a course list, a detail page for each course, an about
          page and a catch-all 404 route.
        </p>
        <p>
          Navigation uses <strong>NavLink</strong> so the current page is always
          highlighted. The detail page reads the URL with <strong>useParams</strong>
          and the back button uses <strong>useNavigate(-1)</strong>. A
          <strong>HashRouter</strong> keeps every route refreshable on GitHub
          Pages, where the server cannot rewrite deep links.
        </p>

        <div className="about-facts">
          <div className="fact"><span className="k">ROUTES</span><span className="v">5</span></div>
          <div className="fact"><span className="k">COURSES</span><span className="v">${COURSES.length}</span></div>
          <div className="fact"><span className="k">ROUTER</span><span className="v">v6 · HashRouter</span></div>
        </div>
      </section>
    `;
  }

  /* ---------- 404 ---------- */

  function NotFound() {
    return html`
      <section className="cat-404">
        <div>
          <div className="code">404</div>
          <h1>Page not found.</h1>
          <p>
            This URL does not match any route in the catalog. The catch-all
            <code>path="*"</code> route caught it.
          </p>
          <${Link} to="/" className="cat-btn primary">
            Back to home <span className="arrow">↗</span>
          <//>
        </div>
      </section>
    `;
  }

  /* ---------- App ---------- */

  function ScrollToTop() {
    var location = useLocation();
    React.useEffect(function () {
      window.scrollTo({ top: 0, behavior: "auto" });
    }, [location.pathname]);
    return null;
  }

  function Title() {
    var location = useLocation();
    React.useEffect(function () {
      var page = { "/": "Home", "/courses": "Courses", "/about": "About" }[location.pathname];
      if (!page && location.pathname.indexOf("/courses/") === 0) page = "Course";
      document.title = (page ? page + " · " : "") + "Course Catalog";
    }, [location.pathname]);
    return null;
  }

  function App() {
    return html`
      <${React.Fragment}>
        <${ScrollToTop} />
        <${Title} />
        <${RR.Routes}>
          <${RR.Route} path="/" element=${html`<${Layout} />`}>
            <${RR.Route} index element=${html`<${Home} />`} />
            <${RR.Route} path="courses" element=${html`<${Courses} />`} />
            <${RR.Route} path="courses/:id" element=${html`<${CourseDetail} />`} />
            <${RR.Route} path="about" element=${html`<${About} />`} />
            <${RR.Route} path="*" element=${html`<${NotFound} />`} />
          <//>
        <//>
      <//>
    `;
  }

  var root = document.getElementById("root");
  if (root) {
    ReactDOM.createRoot(root).render(html`<${RR.HashRouter}><${App} /><//>`);
  }
})();
