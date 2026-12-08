import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import NodeServer from "./pages/NodeServer";
import GradeCalculator from "./pages/GradeCalculator";
import Exercises from "./pages/Exercises";
import Portfolio from "./pages/Portfolio";

const TITLES = {
  "/": "Week 14.2",
  "/node-server": "Node.js server",
  "/grade-calculator": "Grade calculator",
  "/exercises": "Practice exercises",
  "/portfolio": "Portfolio"
};

function NotFound() {
  return (
    <section className="page narrow">
      <span className="kicker">Error 404</span>
      <h1>
        Route not found<em>.</em>
      </h1>
      <p className="lede">
        That URL is not part of Week 14.2. Use the navigation above to pick one
        of the four tasks.
      </p>
      <Link to="/" className="button">
        Back to the hub ↗
      </Link>
    </section>
  );
}

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    const title = TITLES[location.pathname];
    document.title =
      location.pathname === "/"
        ? "Week 14.2 · Node.js"
        : `${title ? `${title} · ` : ""}Week 14.2 · Node.js`;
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
          <Route path="node-server" element={<NodeServer />} />
          <Route path="grade-calculator" element={<GradeCalculator />} />
          <Route path="exercises" element={<Exercises />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
