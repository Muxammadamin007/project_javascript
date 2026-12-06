/* ============================================================
   Pages — Index, Profile, Archive, Project detail, Contact, 404
   ============================================================ */

(function () {
  "use strict";

  var html = htm.bind(React.createElement);
  var RR = window.ReactRouterDOM;
  var Link = RR.Link;
  var useParams = RR.useParams;
  var useNavigate = RR.useNavigate;

  var DATA = window.PORTFOLIO_DATA;

  function pad(value) {
    return value < 10 ? "0" + value : String(value);
  }

  /* ============================================================
     Home / Index
     ============================================================ */

  function Home() {
    var profile = DATA.profile;
    var archiveCount = DATA.archive.length;

    var languages = [];
    DATA.archive.forEach(function (item) {
      if (item.language && item.language !== "—" && languages.indexOf(item.language) === -1) {
        languages.push(item.language);
      }
    });

    var words = [];
    DATA.skills.forEach(function (group) {
      group.items.forEach(function (item) { words.push(item); });
    });
    words = words.concat(["React Router", "GitHub Pages", "REST APIs", "Responsive Design"]);

    return html`
      <section className="page">
        <div className="page-mast">
          <span>Index — 001</span>
          <span>Selected works & notes</span>
          <span>2026</span>
        </div>

        <div className="home-hero">
          <div>
            <p className="kicker">Computer engineering · Web development</p>

            <h1 className="home-title">
              <span className="line-1">${profile.firstName}</span>
              <span className="line-2"><em>${profile.lastName}</em><span className="dot">.</span></span>
            </h1>

            <p className="home-lead">
              I'm a <strong>web developer</strong> studying computer engineering at
              <strong> ${profile.university}</strong>. I build interfaces with React,
              connect them to small backends, and care about how they behave on a
              phone as much as on a monitor.
            </p>

            <div className="home-actions">
              <${Link} to="/projects" className="btn solid">
                View the archive <span className="arrow">↗</span>
              <//>
              <${Link} to="/about" className="btn ghost">
                Read the profile <span className="arrow">↘</span>
              <//>
            </div>
          </div>

          <aside className="id-card" aria-label="Student card">
            <div className="id-top">
              <span>Student ID</span>
              <span>${profile.studentId}</span>
            </div>

            <div className="id-photo">
              <img src=${profile.photo} alt=${"Portrait of " + profile.fullName} />
            </div>

            <div className="id-rows">
              <div className="id-row"><span className="k">Name</span><span className="v">${profile.fullName}</span></div>
              <div className="id-row"><span className="k">Role</span><span className="v">${profile.role}</span></div>
              <div className="id-row"><span className="k">Focus</span><span className="v">${profile.focus.join(" · ")}</span></div>
              <div className="id-row"><span className="k">From</span><span className="v">${profile.origin}</span></div>
            </div>

            <div className="id-foot">
              <span>Valid 2025 — 2029</span>
              <span className="live-dot">Active</span>
            </div>
            <div className="barcode" aria-hidden="true"></div>
          </aside>
        </div>

        <div className="vitals">
          ${DATA.stats.map(function (stat) {
            return html`
              <div className="vital" key=${stat.label}>
                <span className="value">${stat.value}</span>
                <span className="label">${stat.label}</span>
                <span className="note">${stat.note}</span>
              </div>
            `;
          })}
        </div>

        <div className="now-line">
          <span className="tag">Now</span>
          <span>${profile.currently}</span>
          <span style=${{ marginLeft: "auto", color: "var(--faint)" }}>${profile.availability}</span>
        </div>

        <div className="contents">
          <div className="contents-head">
            <span>Contents</span>
            <span>03 sections</span>
          </div>

          <${Link} to="/about" className="contents-row">
            <span className="c-num">01</span>
            <span className="c-title">Profile</span>
            <span className="c-desc">Education, toolkit, timeline and how I work</span>
            <span className="c-arrow">↗</span>
          <//>

          <${Link} to="/projects" className="contents-row">
            <span className="c-num">02</span>
            <span className="c-title">Archive</span>
            <span className="c-desc">Six featured projects and ${archiveCount} public repositories</span>
            <span className="c-arrow">↗</span>
          <//>

          <${Link} to="/contact" className="contents-row">
            <span className="c-num">03</span>
            <span className="c-title">Correspondence</span>
            <span className="c-desc">Email, GitHub and a controlled contact form</span>
            <span className="c-arrow">↗</span>
          <//>
        </div>

        <div className="work-index">
          <div className="section-head">
            <div>
              <span className="kicker">01 — Selected work</span>
              <h2>The archive<em>.</em></h2>
            </div>
            <span className="side">
              ${DATA.projects.length} featured projects<br />
              ${archiveCount} public repositories
            </span>
          </div>

          <ol className="work-list">
            ${DATA.projects.map(function (project, index) {
              return html`
                <li key=${project.id}>
                  <${Link} to=${"/projects/" + project.id} className="work-row">
                    <span className="w-num">${pad(index + 1)}</span>
                    <span className="w-title">${project.title}</span>
                    <span className="w-meta">${project.label} · ${project.year}</span>
                    <span className="w-arrow">↗</span>
                  <//>
                </li>
              `;
            })}
          </ol>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            ${words.concat(words).map(function (word, index) {
              return html`<span className="marquee-item" key=${word + index}>${word}</span>`;
            })}
          </div>
        </div>

        <div className="github-strip">
          <div>
            <span className="kicker">Open source · GitHub</span>
            <div className="big">${archiveCount} public<br /><em>repositories.</em></div>
            <p>
              Coursework, experiments and the projects on this page — all public.
              The complete list, with live links where they exist, is on the
              projects page.
            </p>
            <div className="home-actions">
              <a className="btn ghost" href=${profile.github} target="_blank" rel="noopener noreferrer">
                Open GitHub <span className="arrow">↗</span>
              </a>
            </div>
          </div>

          <div className="lang-list">
            ${languages.map(function (language) {
              return html`<span className="lang" key=${language}>${language}</span>`;
            })}
          </div>
        </div>
      </section>
    `;
  }

  /* ============================================================
     About / Profile
     ============================================================ */

  function About() {
    var profile = DATA.profile;

    return html`
      <section className="page">
        <div className="page-mast">
          <span>Index — 002</span>
          <span>Profile</span>
          <span>${profile.location}</span>
        </div>

        <div className="sheet-head">
          <span className="kicker">The profile sheet</span>
          <h1>A student,<br />a builder<em>.</em></h1>
          <p>${profile.longBio}</p>
        </div>

        <div className="profile-grid">
          <figure className="plate">
            <img src=${profile.photo} alt=${"Portrait of " + profile.fullName} />
            <figcaption>
              <span>Plate 01</span>
              <span>${profile.location}</span>
            </figcaption>
          </figure>

          <div className="profile-body">
            <div className="data-list">
              <div className="data-row"><span className="k">Name</span><span className="v">${profile.fullName}</span></div>
              <div className="data-row"><span className="k">Student ID</span><span className="v">${profile.studentId}</span></div>
              <div className="data-row"><span className="k">University</span><span className="v">${profile.university}</span></div>
              <div className="data-row"><span className="k">Focus</span><span className="v">${profile.focus.join(" · ")}</span></div>
              <div className="data-row"><span className="k">Languages</span><span className="v">${profile.languages.join(" · ")}</span></div>
              <div className="data-row"><span className="k">Status</span><span className="v">${profile.availability}</span></div>
            </div>

            <div className="prose">
              <p>${profile.bio}</p>
              <p>
                I study at ${profile.university} and spend the rest of my time
                rebuilding old exercises until they make sense. The projects on
                this site started as coursework; the archive is everything else
                that did not fit in a single week.
              </p>
            </div>
          </div>
        </div>

        <div className="about-cols">
          <section>
            <div className="col-head">
              <h2>Education</h2>
              <span className="count">${pad(DATA.education.length)} entries</span>
            </div>

            <div className="edu-list">
              ${DATA.education.map(function (item) {
                return html`
                  <div className="edu-item" key=${item.place}>
                    <span className="edu-period">${item.period}</span>
                    <div className="edu-main">
                      <h3>${item.place}</h3>
                      <p className="detail">${item.detail}</p>
                      <p className="note">${item.note}</p>
                    </div>
                  </div>
                `;
              })}
            </div>
          </section>

          <section>
            <div className="col-head">
              <h2>Toolkit</h2>
              <span className="count">${pad(DATA.skills.length)} groups</span>
            </div>

            <div className="skill-list">
              ${DATA.skills.map(function (group) {
                return html`
                  <div className="skill-item" key=${group.group}>
                    <span className="skill-icon">${group.icon}</span>
                    <div>
                      <h3>${group.group}</h3>
                      <div className="skill-tags">
                        ${group.items.map(function (item) {
                          return html`<span className="tag-pill" key=${item}>${item}</span>`;
                        })}
                      </div>
                    </div>
                  </div>
                `;
              })}
            </div>
          </section>
        </div>

        <div className="timeline">
          ${DATA.timeline.map(function (item) {
            return html`
              <div className="tl-item" key=${item.year}>
                <span className="tl-year">${item.year}</span>
                <h3>${item.title}</h3>
                <p>${item.body}</p>
              </div>
            `;
          })}
        </div>

        <div className="principles">
          <div className="section-head">
            <div>
              <span className="kicker">How I work</span>
              <h2>Four rules<em>.</em></h2>
            </div>
            <span className="side">Applied to every project<br />on this page</span>
          </div>

          <div className="principles-grid">
            ${DATA.principles.map(function (item) {
              return html`
                <div className="principle" key=${item.number}>
                  <span className="num">${item.number}</span>
                  <h3>${item.title}</h3>
                  <p>${item.body}</p>
                </div>
              `;
            })}
          </div>
        </div>
      </section>
    `;
  }

  /* ============================================================
     Projects / Archive
     ============================================================ */

  function Projects() {
    var filterState = React.useState("all");
    var filter = filterState[0];
    var setFilter = filterState[1];

    var categories = [{ key: "all", label: "All work" }];
    DATA.projects.forEach(function (project) {
      var exists = categories.some(function (category) {
        return category.key === project.category;
      });
      if (!exists) {
        categories.push({ key: project.category, label: project.label });
      }
    });

    function countFor(key) {
      if (key === "all") return DATA.projects.length;
      return DATA.projects.filter(function (project) {
        return project.category === key;
      }).length;
    }

    var visible = DATA.projects.filter(function (project) {
      return filter === "all" || project.category === filter;
    });

    return html`
      <section className="page">
        <div className="page-mast">
          <span>Index — 003</span>
          <span>The archive</span>
          <span>${pad(DATA.projects.length)} featured · ${DATA.archive.length} repos</span>
        </div>

        <div className="sheet-head">
          <span className="kicker">Selected work · 2024 — 2026</span>
          <h1>Built, broken,<br />rebuilt<em>.</em></h1>
          <p>
            Six projects documented in detail, followed by every public
            repository on the account. Filter the featured work by type, then
            open a project for the full story.
          </p>
        </div>

        <div className="filter-tabs" role="group" aria-label="Filter projects">
          ${categories.map(function (category) {
            return html`
              <button
                key=${category.key}
                type="button"
                className=${"filter-tab" + (filter === category.key ? " is-active" : "")}
                aria-pressed=${filter === category.key}
                onClick=${function () { setFilter(category.key); }}
              >
                ${category.label} <span className="count">${pad(countFor(category.key))}</span>
              </button>
            `;
          })}
        </div>

        ${visible.length
          ? html`
              <ol className="featured-list">
                ${visible.map(function (project) {
                  var index = DATA.projects.indexOf(project) + 1;
                  return html`
                    <li key=${project.id}>
                      <${Link} to=${"/projects/" + project.id} className="featured-row">
                        <span className="f-num">${pad(index)}</span>
                        <span>
                          <span className="f-title">${project.title}</span>
                          <span className="f-desc">${project.description}</span>
                        </span>
                        <span className="f-meta">
                          <span className="cat">${project.label}</span>
                          <span>${project.year}</span>
                          <span>${project.tags.slice(0, 2).join(" · ")}</span>
                        </span>
                        <span className="f-arrow">↗</span>
                      <//>
                    </li>
                  `;
                })}
              </ol>
            `
          : html`<div className="empty-state">No projects in this category yet.</div>`}

        <div className="archive-block">
          <div className="archive-head">
            <h2>GitHub archive<em style=${{ fontStyle: "italic", color: "var(--sand)" }}>.</em></h2>
            <span className="count">${DATA.archive.length} public repositories · since 2024</span>
          </div>

          <div className="archive-table">
            <div className="ar-head">
              <span>Repository</span>
              <span>Note</span>
              <span>Stack</span>
              <span>Year</span>
              <span style=${{ textAlign: "right" }}>Links</span>
            </div>

            ${DATA.archive.map(function (item) {
              return html`
                <div className="ar-row" key=${item.name}>
                  <span className="ar-name">${item.name}</span>
                  <span className="ar-note">${item.note}</span>
                  <span className="ar-lang">${item.language}</span>
                  <span className="ar-year">${item.year}</span>
                  <span className="ar-links">
                    ${item.demo
                      ? html`<a href=${item.demo} target="_blank" rel="noopener noreferrer">Live ↗</a>`
                      : html`<span className="muted">—</span>`}
                    <a href=${item.repo} target="_blank" rel="noopener noreferrer">Code ↗</a>
                  </span>
                </div>
              `;
            })}
          </div>
        </div>
      </section>
    `;
  }

  /* ============================================================
     Project detail
     ============================================================ */

  function ProjectDetail() {
    var params = useParams();
    var navigate = useNavigate();

    var project = DATA.projects.find(function (item) {
      return item.id === params.id;
    });

    if (!project) {
      return html`
        <section className="page">
          <div className="nf">
            <div>
              <span className="kicker">Error — unknown plate</span>
              <div className="nf-code">404</div>
              <h1>No project with that id<em>.</em></h1>
              <p>
                “${params.id}” is not in the data file. It may have been renamed
                or removed from the archive.
              </p>
              <${Link} to="/projects" className="btn solid">
                Back to the archive <span className="arrow">↗</span>
              <//>
            </div>
          </div>
        </section>
      `;
    }

    var index = DATA.projects.indexOf(project);
    var next = DATA.projects[(index + 1) % DATA.projects.length];

    return html`
      <section className="page">
        <div className="detail-nav">
          <button
            type="button"
            className="text-link"
            onClick=${function () { navigate(-1); }}
            style=${{ background: "transparent", border: 0, padding: 0, cursor: "pointer" }}
          >
            ← Back
          </button>
          <${Link} to="/projects" className="text-link">All projects ↗<//>
        </div>

        <div className="plate-head">
          <span className="kicker">Plate ${pad(index + 1)} · ${project.label} · ${project.year}</span>
          <h1>${project.title}<em>.</em></h1>
          <p className="plate-lede">${project.description}</p>
        </div>

        <div className="spec-grid">
          <div className="spec"><span className="k">Role</span><span className="v">${project.role}</span></div>
          <div className="spec"><span className="k">Status</span><span className="v">${project.status}</span></div>
          <div className="spec"><span className="k">Year</span><span className="v">${project.year}</span></div>
          <div className="spec"><span className="k">Stack</span><span className="v">${project.tags.join(", ")}</span></div>
        </div>

        <div className="detail-cols">
          <article className="detail-main">
            <div className="prose">
              <p>${project.longDescription}</p>
            </div>

            <h2>Notes<em>.</em></h2>
            <ol className="notes">
              ${project.highlights.map(function (item, noteIndex) {
                return html`
                  <li key=${item}>
                    <span className="n-num">${pad(noteIndex + 1)}</span>
                    <span>${item}</span>
                  </li>
                `;
              })}
            </ol>
          </article>

          <aside className="detail-aside">
            <div className="side-block">
              <span className="kicker">Stack</span>
              <div className="stack-tags">
                ${project.tags.map(function (tag) {
                  return html`<span className="tag-pill" key=${tag}>${tag}</span>`;
                })}
              </div>
            </div>

            <div className="side-block">
              <span className="kicker">Links</span>
              ${project.demo
                ? html`<a className="side-link" href=${project.demo} target="_blank" rel="noopener noreferrer">Live project ↗</a>`
                : null}
              <a className="side-link" href=${project.repo} target="_blank" rel="noopener noreferrer">Source code ↗</a>
            </div>

            <div className="side-block">
              <span className="kicker">Index</span>
              <span style=${{ color: "var(--mut)", fontSize: "11px", lineHeight: 1.7 }}>
                ${pad(index + 1)} of ${pad(DATA.projects.length)} featured projects.${" "}
                ${DATA.archive.length} repositories in the full archive.
              </span>
            </div>
          </aside>
        </div>

        <div className="next-project">
          <span className="k">Next project</span>
          <${Link} to=${"/projects/" + next.id} className="next-link">
            ${next.title} <span>↗</span>
          <//>
        </div>
      </section>
    `;
  }

  /* ============================================================
     Contact
     ============================================================ */

  function Contact() {
    var formState = React.useState({ name: "", email: "", message: "" });
    var form = formState[0];
    var setForm = formState[1];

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

    var profile = DATA.profile;

    return html`
      <section className="page">
        <div className="page-mast">
          <span>Index — 004</span>
          <span>Correspondence</span>
          <span>${profile.location}</span>
        </div>

        <div className="sheet-head">
          <span className="kicker">Contact · open to internships</span>
          <h1>Say hello<em>.</em></h1>
          <p>
            A controlled React form: every keystroke updates state, the submit
            handler validates and logs the result to the console.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-copy">
            <p className="lede">
              I am looking for an internship where I can keep building on the
              front end while learning more about the backend. If you have a
              project, a question or a correction, the form is the fastest way
              to reach me.
            </p>

            <div className="contact-list">
              <div className="contact-item">
                <span className="ci-k">Email</span>
                <a className="ci-v" href=${"mailto:" + profile.email}>${profile.email}</a>
              </div>
              <div className="contact-item">
                <span className="ci-k">GitHub</span>
                <a className="ci-v" href=${profile.github} target="_blank" rel="noopener noreferrer">github.com/Muxammadamin007</a>
              </div>
              <div className="contact-item">
                <span className="ci-k">Instagram</span>
                <a className="ci-v" href=${profile.instagram} target="_blank" rel="noopener noreferrer">@khakmv_777</a>
              </div>
              <div className="contact-item">
                <span className="ci-k">University</span>
                <span className="ci-v">${profile.university} · ${profile.location}</span>
              </div>
              <div className="contact-item">
                <span className="ci-k">From</span>
                <span className="ci-v">${profile.origin}</span>
              </div>
            </div>

            <span className="availability">${profile.availability}</span>
          </div>

          <form className="letter" onSubmit=${handleSubmit} noValidate>
            <div className="letter-head">
              <span>New message</span>
              <span>Logs to console</span>
            </div>

            <div className="field">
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

            <div className="field">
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

            <div className="field">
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

            <div className="letter-actions">
              <button type="submit" className="btn solid">
                Send message <span className="arrow">↗</span>
              </button>
              <span className="form-note">Controlled React form</span>
            </div>

            ${sent
              ? html`<div className="form-success" role="status">
                  Message captured. Open the browser console to see the submitted values.
                </div>`
              : null}
          </form>
        </div>
      </section>
    `;
  }

  /* ============================================================
     404
     ============================================================ */

  function NotFound() {
    return html`
      <section className="page">
        <div className="nf">
          <div>
            <span className="kicker">Error — route not found</span>
            <div className="nf-code">404</div>
            <h1>This page is not in the index<em>.</em></h1>
            <p>
              The URL you opened does not match any route in this application.
              The catch-all <code>path="*"</code> route caught it.
            </p>
            <${Link} to="/" className="btn solid">
              Return to index <span className="arrow">↗</span>
            <//>
          </div>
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
