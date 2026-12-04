/* ============================================================
   Week 13.2 — Portfolio data
   All content lives here, never hardcoded inside the components.
   ============================================================ */

window.PORTFOLIO_DATA = {
  profile: {
    firstName: "Mukhammadamin",
    lastName: "Khakimov",
    fullName: "Mukhammadamin Khakimov",
    studentId: "202537558",
    role: "Computer Engineering Student",
    university: "Gachon University",
    location: "South Korea",
    bio:
      "I am a computer engineering student interested in web development, " +
      "backend technologies and artificial intelligence. I enjoy learning new " +
      "things and turning ideas into useful projects.",
    photo: "../../darkphoto.jpg",
    email: "muxammadaminxakimov@gmail.com",
    github: "https://github.com/Muxammadamin007",
    instagram: "https://www.instagram.com/khakmv_777/",
    yearsCoding: "3+"
  },

  stats: [
    { value: "05", label: "Projects built", note: "Personal & coursework" },
    { value: "08", label: "Technologies", note: "Front-end to backend" },
    { value: "3+", label: "Years coding", note: "Learning by building" }
  ],

  education: [
    {
      period: "2025 — now",
      place: "Gachon University",
      detail: "Computer Engineering · K0126_002",
      note: "Web Programming, data structures and software fundamentals."
    },
    {
      period: "2024 — 2025",
      place: "Self-study",
      detail: "HTML · CSS · JavaScript · React",
      note: "Built small projects and rebuilt them smaller after every bug."
    }
  ],

  skills: [
    {
      group: "Frontend",
      icon: "◧",
      items: ["HTML5", "CSS3", "JavaScript", "React", "React Router", "Responsive design"]
    },
    {
      group: "Backend",
      icon: "◨",
      items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Git"]
    },
    {
      group: "Tools & Interests",
      icon: "◇",
      items: ["GitHub Pages", "Figma", "Accessibility", "Performance", "AI tooling"]
    }
  ],

  projects: [
    {
      id: "ai-travel-planner",
      title: "AI Travel Planner",
      category: "fullstack",
      label: "Full-stack",
      status: "In progress",
      symbol: "✈",
      year: "2026",
      role: "Team project · Team 19",
      description:
        "A travel planning application that helps users explore destinations and organise trips around their budget and interests.",
      longDescription:
        "AI Travel Planner is a collaborative concept that combines destination discovery with an AI assistant. Users describe the trip they want and the app proposes an itinerary, budget split and places worth visiting. My part focused on the interface, the data flow between the client and the API, and keeping the layout readable on small screens.",
      highlights: [
        "Destination search and AI-assisted itinerary suggestions",
        "Budget and interest filters that update the plan live",
        "Responsive layout tested from 360px upward",
        "Team documentation and project proposal"
      ],
      tags: ["React", "Node.js", "Express", "PostgreSQL"],
      link: "https://bahriddinoff01.github.io/ai-travel-planner/"
    },
    {
      id: "personal-portfolio",
      title: "Personal Portfolio",
      category: "frontend",
      label: "Frontend",
      status: "Personal project",
      symbol: "✦",
      year: "2026",
      role: "Personal · Design & build",
      description:
        "A responsive portfolio website with profile editing, saved settings, project filtering and theme switching.",
      longDescription:
        "The portfolio is where this course comes together. It started as a single HTML page and grew into a small system: a dark, grid-based visual language, a profile editor that persists to localStorage, project filtering and a light/dark theme. This week I rebuilt it as a React single-page app with React Router.",
      highlights: [
        "Five routes rendered without a page reload",
        "Profile editor persisted in localStorage",
        "Project filtering and search",
        "Reusable visual system: type scale, spacing and motion"
      ],
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
      link: "https://muxammadamin007.github.io/Portfolio/"
    },
    {
      id: "book-search",
      title: "Book Search App",
      category: "frontend",
      label: "Frontend",
      status: "Coursework",
      symbol: "▤",
      year: "2025",
      role: "Week 7 · Individual",
      description:
        "A search interface that queries a public book API and renders results as a responsive card grid.",
      longDescription:
        "A small app built to practise fetch, loading states and error handling. The search box is debounced, results render as cards and every empty or failed request has a clear message instead of a blank screen.",
      highlights: [
        "Debounced search input",
        "Loading, empty and error states",
        "API data mapped into reusable cards",
        "Keyboard-friendly result grid"
      ],
      tags: ["JavaScript", "Fetch", "API", "CSS Grid"],
      link: "https://muxammadamin007.github.io/booksearch/"
    },
    {
      id: "react-learning-projects",
      title: "React Learning Projects",
      category: "coursework",
      label: "Coursework",
      status: "Practice",
      symbol: "⚛",
      year: "2026",
      role: "Weeks 11 — 13 · Individual",
      description:
        "A collection of practice tasks exploring React components, state, forms, effects and routing.",
      longDescription:
        "Every week adds a new layer: components and props, then state and events, then forms, then effects and finally routing. The tasks are intentionally small so each concept stays visible, but they share one visual language so the whole archive reads as a single project.",
      highlights: [
        "Component and props exercises",
        "Controlled forms with validation",
        "useEffect data loading and cleanup",
        "React Router v6 routes, params and nested layouts"
      ],
      tags: ["React", "JavaScript", "Hooks", "React Router"],
      link: "https://muxammadamin007.github.io/project_javascript/"
    },
    {
      id: "web-programming-exercises",
      title: "Web Programming Exercises",
      category: "coursework",
      label: "Coursework",
      status: "Practice",
      symbol: "⌘",
      year: "2025 — 2026",
      role: "Semester archive · Individual",
      description:
        "Small web programming exercises created to practise frontend development, API requests and interactive interfaces.",
      longDescription:
        "The weekly exercises from the Web Programming course, collected in one place. They cover semantic HTML, layout, forms and validation, accessibility, performance and API integration. Each exercise is kept as a standalone page so the reasoning behind it stays readable.",
      highlights: [
        "Semantic HTML and accessible forms",
        "CSS layout: flexbox, grid, responsive rules",
        "API requests with real error handling",
        "Accessibility and performance audits"
      ],
      tags: ["HTML", "CSS", "JavaScript", "API"],
      link: "https://muxammadamin007.github.io/project_javascript/"
    }
  ]
};
