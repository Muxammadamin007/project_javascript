/* ============================================================
   Week 13.2 — Practice Challenge data
   Five courses, each with a detail route: /courses/:id
   ============================================================ */

window.COURSES = [
  {
    id: 1,
    code: "CS-201",
    title: "Web Programming",
    instructor: "Dr. Toshpulatov",
    credits: 3,
    level: "Core",
    semester: "Spring 2026",
    schedule: "Mon / Wed · 10:30 — 12:00",
    room: "Engineering Hall B, Room 204",
    summary:
      "Build modern, accessible interfaces with HTML, CSS, JavaScript and React, then ship them to the web.",
    description:
      "This course follows the whole path from a semantic HTML page to a routed React application. We cover layout with flexbox and grid, responsive design, DOM events, fetch and APIs, component state, forms, effects and finally client-side routing with React Router. Every week ends with a small deliverable that is published on GitHub Pages.",
    topics: ["Semantic HTML", "CSS layout", "JavaScript & DOM", "Fetch & APIs", "React", "React Router"]
  },
  {
    id: 2,
    code: "CS-214",
    title: "Database Systems",
    instructor: "Dr. Kim",
    credits: 3,
    level: "Core",
    semester: "Spring 2026",
    schedule: "Tue / Thu · 09:00 — 10:30",
    room: "Engineering Hall A, Room 118",
    summary:
      "Relational modelling, SQL and the trade-offs behind storing data that has to stay correct.",
    description:
      "Starting from the relational model, the course moves through keys, normalisation and SQL queries before reaching transactions, indexes and query planning. The project builds a small but complete database for an application, including schema design, seed data and the queries the app actually needs.",
    topics: ["Relational model", "SQL", "Normalisation", "Transactions", "Indexes", "Query planning"]
  },
  {
    id: 3,
    code: "CS-230",
    title: "Mobile App Development",
    instructor: "Dr. Lee",
    credits: 2,
    level: "Elective",
    semester: "Spring 2026",
    schedule: "Fri · 13:00 — 16:00",
    room: "Innovation Lab, Room 302",
    summary:
      "Design and ship a small mobile application, from navigation and layout to local storage.",
    description:
      "A hands-on studio course. Each student designs an app, builds its screens, connects the navigation and persists data locally. The focus is on small screens, touch targets, loading states and the difference between a demo and something another person can actually use.",
    topics: ["App structure", "Navigation", "Layout for small screens", "Local storage", "Touch UX"]
  },
  {
    id: 4,
    code: "CS-218",
    title: "Computer Networks",
    instructor: "Dr. Park",
    credits: 3,
    level: "Core",
    semester: "Spring 2026",
    schedule: "Mon / Wed · 14:00 — 15:30",
    room: "Engineering Hall C, Room 210",
    summary:
      "How data moves between machines: protocols, addressing, routing and the layers underneath the web.",
    description:
      "The course explains what actually happens between typing a URL and seeing a page. We work through the TCP/IP stack, DNS, HTTP, addressing and routing, then use packet captures to watch real traffic and debug real problems.",
    topics: ["TCP/IP", "DNS", "HTTP", "Addressing", "Routing", "Packet analysis"]
  },
  {
    id: 5,
    code: "CS-241",
    title: "AI Fundamentals",
    instructor: "Dr. Choi",
    credits: 3,
    level: "Elective",
    semester: "Spring 2026",
    schedule: "Tue / Thu · 11:00 — 12:30",
    room: "AI Center, Room 105",
    summary:
      "The ideas behind modern AI systems and how to use them responsibly inside real applications.",
    description:
      "An introduction to the concepts that power today's AI tools: data, models, training and evaluation. The course stays practical, pairing each idea with a small experiment and a discussion of limits, bias and cost so that AI features are added to products with judgement rather than hype.",
    topics: ["Data & features", "Models", "Training", "Evaluation", "Bias & limits", "AI in products"]
  }
];
