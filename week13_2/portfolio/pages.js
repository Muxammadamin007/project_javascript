/* ============================================================
   Pages — Home, About, Projects, ProjectDetail, Contact, 404
   ============================================================ */

(function () {
  "use strict";

  var html = htm.bind(React.createElement);
  var RR = window.ReactRouterDOM;
  var Link = RR.Link;
  var useParams = RR.useParams;
  var useNavigate = RR.useNavigate;

  var DATA = window.PORTFOLIO_DATA;

  /* ---------- shared card ---------- */

  function ProjectCard(project) {
    return html`
      <${Link} to=${"/projects/" + project.id} className="proj-card" key=${project.id}>
        <div className="proj-top">
          <span className="proj-tag">${project.label.toUpperCase()}</span>
          <span className="proj-symbol">${project.symbol}</span>
        </div>

        <div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>

        <div className="proj-bottom">
          <span>${project.tags.slice(0, 3).join(" · ")}</span>
          <span className="open">VIEW ↗</span>
        </div>
      <//>
    `;
  }

  /* ---------- Home ---------- */

  function Home() {
    var profile = DATA.profile;

    return html`
      <section className="home-hero">
        <div>
          <p className="eyebrow-line">COMPUTER ENGINEERING STUDENT</p>

          <h1>
            ${profile.firstName}
            <span className="outline">
              ${profile.lastName}<span className="dot">.</span>
            </span>
          </h1>

          <p className="lead">
            I'm a <strong>web developer</strong> familiar with React and backend
            development, currently studying at <strong>Gachon University</strong>.
            I'm exploring the intersection of web technologies and artificial
            intelligence to build useful digital experiences.
          </p>

          <div className="hero-actions">
            <${Link} to="/projects" className="btn btn-primary">
              View projects <span className="arrow">↗</span>
            <//>
            <${Link} to="/about" className="btn">
              About me <span className="arrow">↘</span>
            <//>
          </div>
        </div>

        <div className="hero-portrait">
          <div className="orbit"></div>
          <div className="frame">
            <img src=${profile.photo} alt=${"Portrait of " + profile.fullName} />
          </div>
          <div className="tag"><span>●</span> CURRENTLY DEVELOPING</div>
        </div>
      </section>

      <section className="stat-row">
        ${DATA.stats.map(function (stat) {
          return html`
            <div className="stat" key=${stat.label}>
              <span className="value">${stat.value}</span>
              <span className="label">${stat.label}</span>
              <span className="note">${stat.note}</span>
            </div>
          `;
        })}
      </section>

      <section className="section">
        <div className="block-head">
          <div>
            <span className="index">01 — SELECTED WORK</span>
            <h2>Projects<span>.</span></h2>
          </div>
          <p className="hint">
            Personal development and coursework, from a first HTML page to a
            routed React application.
          </p>
        </div>

        <div className="card-grid">
          ${DATA.projects.slice(0, 4).map(ProjectCard)}
        </div>
      </section>
    `;
  }

  /* ---------- About ---------- */

  function About() {
    var profile = DATA.profile;

    return html`
      <section className="page">
        <div className="page-head">
          <p className="eyebrow-line">02 — ABOUT</p>
          <h1>Learning, building,<br />improving<span>.</span></h1>
          <p>
            A short introduction to who I am, what I study and the tools I use
            to turn ideas into working interfaces.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-photo">
            <img src=${profile.photo} alt=${"Portrait of " + profile.fullName} />
            <div className="caption">
              <span>${profile.location}</span>
              <span>● ${profile.university}</span>
            </div>
          </div>

          <div className="about-copy">
            <p>${profile.bio}</p>
            <p>
              I learn best by building something small, breaking it, and then
              rebuilding it with fewer parts. Most of what I know about layout,
              state and routing comes from fixing pages that refused to behave.
            </p>

            <div className="sub-block">
              <span className="label">EDUCATION</span>
              ${DATA.education.map(function (item) {
                return html`
                  <div className="edu-row" key=${item.place}>
                    <span className="period">${item.period}</span>
                    <div>
                      <h4>${item.place}</h4>
                      <p className="detail">${item.detail}</p>
                      <p className="note">${item.note}</p>
                    </div>
                  </div>
                `;
              })}
            </div>

            <div className="sub-block">
              <span className="label">SKILLS</span>
              <div className="skill-groups">
                ${DATA.skills.map(function (group) {
                  return html`
                    <div className="skill-group" key=${group.group}>
                      <span className="icon">${group.icon}</span>
                      <div>
                        <h4>${group.group}</h4>
                        <div className="tags">
                          ${group.items.map(function (item) {
                            return html`<span className="tag-pill" key=${item}>${item}</span>`;
                          })}
                        </div>
                      </div>
                    </div>
                  `;
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- Projects (with filter) ---------- */

  function Projects() {
    var state = React.useState("all");
    var filter = state[0];
    var setFilter = state[1];

    var categories = [{ key: "all", label: "ALL WORK" }];
    DATA.projects.forEach(function (project) {
      if (!categories.some(function (c) { return c.key === project.category; })) {
        categories.push({ key: project.category, label: project.label.toUpperCase() });
      }
    });

    var visible = DATA.projects.filter(function (project) {
      return filter === "all" || project.category === filter;
    });

    return html`
      <section className="page">
        <div className="page-head">
          <p className="eyebrow-line">03 — PROJECTS</p>
          <h1>Projects<span>.</span></h1>
          <p>
            Filter by type, then open a project for the full story. Every card
            links to its own route: <code>/projects/:id</code>.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects">
          ${categories.map(function (category) {
            return html`
              <button
                key=${category.key}
                type="button"
                className=${"chip" + (filter === category.key ? " is-active" : "")}
                aria-pressed=${filter === category.key}
                onClick=${function () { setFilter(category.key); }}
              >
                ${category.label}
              </button>
            `;
          })}
        </div>

        ${visible.length
          ? html`<div className="card-grid">${visible.map(ProjectCard)}</div>`
          : html`<div className="empty-state">No projects in this category yet.</div>`}
      </section>
    `;
  }

  /* ---------- Project detail ---------- */

  function ProjectDetail() {
    var params = useParams();
    var navigate = useNavigate();
    var project = DATA.projects.find(function (item) { return item.id === params.id; });

    if (!project) {
      return html`
        <section className="notfound">
          <div>
            <div className="code">404</div>
            <h1>Project not found.</h1>
            <p>
              There is no project with the id <strong>${params.id}</strong> in the
              data file. It may have been renamed or removed.
            </p>
            <${Link} to="/projects" className="btn btn-primary">
              Back to projects <span className="arrow">↗</span>
            <//>
          </div>
        </section>
      `;
    }

    return html`
      <section className="page">
        <div className="detail-top">
          <button type="button" className="back-btn" onClick=${function () { navigate(-1); }}>
            ← BACK
          </button>
          <${Link} to="/projects" className="back-btn">ALL PROJECTS ↗<//>
        </div>

        <div className="detail-hero">
          <div>
            <p className="eyebrow-line">${project.label.toUpperCase()} · ${project.year}</p>
            <h1>${project.title}<span style=${{ color: "var(--accent)" }}>.</span></h1>
            <p className="desc">${project.description}</p>
          </div>

          <div className="detail-meta">
            <div className="row"><span className="k">ROLE</span><span className="v">${project.role}</span></div>
            <div className="row"><span className="k">STATUS</span><span className="v">${project.status}</span></div>
            <div className="row"><span className="k">YEAR</span><span className="v">${project.year}</span></div>
            <div className="row"><span className="k">STACK</span><span className="v">${project.tags.join(", ")}</span></div>
          </div>
        </div>

        <div className="detail-body">
          <div>
            <h2>About this project</h2>
            <p>${project.longDescription}</p>

            <ul className="highlight-list">
              ${project.highlights.map(function (item) {
                return html`<li key=${item}>${item}</li>`;
              })}
            </ul>
          </div>

          <aside className="detail-side">
            <div className="box">
              <span className="label">STACK</span>
              <div className="tags">
                ${project.tags.map(function (tag) {
                  return html`<span className="tag-pill" key=${tag}>${tag}</span>`;
                })}
              </div>
            </div>

            <div className="box">
              <span className="label">LIVE PROJECT</span>
              <a className="link-out" href=${project.link} target="_blank" rel="noopener noreferrer">
                Open project ↗
              </a>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  /* ---------- Contact (controlled form) ---------- */

  function Contact() {
    var state = React.useState({ name: "", email: "", message: "" });
    var form = state[0];
    var setForm = state[1];

    var errorState = React.useState({});
    var errors = errorState[0];
    var setErrors = errorState[1];

    var sentState = React.useState(false);
    var sent = sentState[0];
    var setSent = sentState[1];

    function handleChange(event) {
      var name = event.target.name;
      var value = event.target.value;
      setForm(function (previous) {
        var next = Object.assign({}, previous);
        next[name] = value;
        return next;
      });
      setSent(false);
    }

    function handleSubmit(event) {
      event.preventDefault();

      var nextErrors = {};

      if (!form.name.trim()) {
        nextErrors.name = "Please enter your name.";
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) {
        nextErrors.email = "Enter a valid email address.";
      }
      if (form.message.trim().length < 10) {
        nextErrors.message = "Write at least 10 characters.";
      }

      setErrors(nextErrors);

      if (Object.keys(nextErrors).length > 0) {
        return;
      }

      // Requirement: the controlled form logs its values to the console.
      console.log("Contact form submitted:", {
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim()
      });

      setForm({ name: "", email: "", message: "" });
      setSent(true);
    }

    return html`
      <section className="page">
        <div className="page-head">
          <p className="eyebrow-line">04 — CONTACT</p>
          <h1>Let's talk<span>.</span></h1>
          <p>
            A controlled React form: every keystroke updates state, the submit
            handler validates and logs the result to the console.
          </p>
        </div>

        <div className="contact-grid">
          <form onSubmit=${handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value=${form.name}
                onChange=${handleChange}
                placeholder="Your name"
                autoComplete="name"
              />
              ${errors.name ? html`<span className="error">${errors.name}</span>` : null}
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value=${form.email}
                onChange=${handleChange}
                placeholder="you@example.com"
                autoComplete="email"
              />
              ${errors.email ? html`<span className="error">${errors.email}</span>` : null}
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value=${form.message}
                onChange=${handleChange}
                placeholder="What would you like to build together?"
              ></textarea>
              ${errors.message ? html`<span className="error">${errors.message}</span>` : null}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Send message <span className="arrow">↗</span>
              </button>
              <span className="form-note">LOGS TO THE CONSOLE</span>
            </div>

            ${sent
              ? html`<div className="form-success" role="status">
                  Message captured. Open the browser console to see the submitted values.
                </div>`
              : null}
          </form>

          <aside className="contact-info">
            <div className="item">
              <span className="ico">@</span>
              <div>
                <span className="k">EMAIL</span>
                <a className="v" href=${"mailto:" + DATA.profile.email}>${DATA.profile.email}</a>
              </div>
            </div>

            <div className="item">
              <span className="ico">↗</span>
              <div>
                <span className="k">GITHUB</span>
                <a className="v" href=${DATA.profile.github} target="_blank" rel="noopener noreferrer">
                  github.com/Muxammadamin007
                </a>
              </div>
            </div>

            <div className="item">
              <span className="ico">◎</span>
              <div>
                <span className="k">UNIVERSITY</span>
                <span className="v">${DATA.profile.university} · ${DATA.profile.location}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  /* ---------- 404 ---------- */

  function NotFound() {
    return html`
      <section className="notfound">
        <div>
          <div className="code">404</div>
          <h1>This page left the route table.</h1>
          <p>
            The URL you opened does not match any route in this app. Use the
            link below to get back to the home page.
          </p>
          <${Link} to="/" className="btn btn-primary">
            Back to home <span className="arrow">↗</span>
          <//>
        </div>
      </section>
    `;
  }

  window.Pages = {
    Home: Home,
    About: About,
    Projects: Projects,
    ProjectDetail: ProjectDetail,
    Contact: Contact,
    NotFound: NotFound
  };
})();
