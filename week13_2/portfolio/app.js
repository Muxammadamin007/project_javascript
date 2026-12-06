/* ============================================================
   Routes + mount
   HashRouter is used because GitHub Pages cannot rewrite deep
   links to index.html; the hash keeps every route refreshable.
   ============================================================ */

(function () {
  "use strict";

  var html = htm.bind(React.createElement);
  var RR = window.ReactRouterDOM;
  var HashRouter = RR.HashRouter;
  var Routes = RR.Routes;
  var Route = RR.Route;
  var useLocation = RR.useLocation;

  var Layout = window.Layout;
  var Pages = window.Pages;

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
      var map = {
        "/": "Index",
        "/about": "Profile",
        "/projects": "Archive",
        "/contact": "Contact"
      };

      var page = map[location.pathname];

      if (!page && location.pathname.indexOf("/projects/") === 0) {
        var id = location.pathname.replace("/projects/", "");
        var project = window.PORTFOLIO_DATA.projects.find(function (item) {
          return item.id === id;
        });
        page = project ? project.title : "Not found";
      }

      document.title = (page ? page + " · " : "") + "Mukhammadamin Khakimov";
    }, [location.pathname]);

    return null;
  }

  function App() {
    return html`
      <${React.Fragment}>
        <${ScrollToTop} />
        <${Title} />
        <${Routes}>
          <${Route} path="/" element=${html`<${Layout} />`}>
            <${Route} index element=${html`<${Pages.Home} />`} />
            <${Route} path="about" element=${html`<${Pages.About} />`} />
            <${Route} path="projects" element=${html`<${Pages.Projects} />`} />
            <${Route} path="projects/:id" element=${html`<${Pages.ProjectDetail} />`} />
            <${Route} path="contact" element=${html`<${Pages.Contact} />`} />
            <${Route} path="*" element=${html`<${Pages.NotFound} />`} />
          <//>
        <//>
      <//>
    `;
  }

  var root = document.getElementById("root");

  if (root) {
    ReactDOM.createRoot(root).render(html`<${HashRouter}><${App} /><//>`);
  }
})();
