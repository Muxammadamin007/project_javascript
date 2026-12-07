import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import Notes from "./pages/Notes";
import Explorer from "./pages/Explorer";

const TITLES = {
  "/": "Brief",
  "/projects": "Repositories",
  "/about": "Profile",
  "/notes": "Exercises",
  "/explorer": "Explorer"
};

function NotFound() {
  return (
    <section className="page narrow">
      <span className="kicker">Error 404</span>
      <h1>
        Route not found<em>.</em>
      </h1>
      <p className="lede">
        The path you opened is not part of this assignment. The catch-all route
        handled it.
      </p>
      <Link to="/" className="button">
        Back to the brief ↗
      </Link>
    </section>
  );
}

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    let title = TITLES[location.pathname];

    if (!title && location.pathname.startsWith("/projects/")) {
      title = decodeURIComponent(
        location.pathname.slice("/projects/".length)
      );
    }

    document.title = `${title ? `${title} · ` : ""}Week 14.1 · GitHub API`;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="notes" element={<Notes />} />
          <Route path="explorer" element={<Explorer />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
