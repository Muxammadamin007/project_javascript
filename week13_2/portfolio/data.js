/* ============================================================
   Week 13.2 — Portfolio data
   Every piece of content lives here, never hardcoded in JSX.
   Projects and archive entries reflect the real public repos at
   github.com/Muxammadamin007.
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
    origin: "Uzbekistan",
    tagline: "I build interfaces that get out of the way.",
    currently: "Rebuilding this portfolio as a routed React application",
    focus: ["React", "Accessibility", "Backend"],
    bio:
      "I am a computer engineering student interested in web development, " +
      "backend technologies and artificial intelligence. I enjoy learning new " +
      "things and turning ideas into useful projects.",
    longBio:
      "I learn by building. Most of what I know about layout, state and routing " +
      "comes from shipping small pages, breaking them, and rebuilding them with " +
      "fewer moving parts. This semester I moved from static HTML to React, then " +
      "to React Router, and this portfolio is the result: one data file, a shared " +
      "layout and five routes that never reload the page.",
    photo: "../../darkphoto.jpg",
    email: "muxammadaminxakimov@gmail.com",
    github: "https://github.com/Muxammadamin007",
    instagram: "https://www.instagram.com/khakmv_777/",
    yearsCoding: "3+",
    availability: "Open to internships & collaboration",
    languages: ["Uzbek", "Russian", "English", "Korean"]
  },

  stats: [
    { value: "26", label: "GitHub repositories", note: "Public · since 2024" },
    { value: "06", label: "Featured projects", note: "Documented in detail" },
    { value: "08", label: "Technologies", note: "Front-end to backend" },
    { value: "3+", label: "Years coding", note: "Learning by building" }
  ],

  principles: [
    {
      number: "01",
      title: "Readable beats clever",
      body:
        "A component that a classmate can follow is worth more than a shorter one nobody can debug. I keep markup semantic and state close to where it is used."
    },
    {
      number: "02",
      title: "Small screens first",
      body:
        "Every layout I ship is tested from 360px upward. If the page only works on a wide monitor, it does not work yet."
    },
    {
      number: "03",
      title: "Data out of the markup",
      body:
        "Content lives in data files, not inside components. This portfolio reads all of its projects, skills and archive entries from a single data.js."
    },
    {
      number: "04",
      title: "Finish the states",
      body:
        "Loading, empty and error states are part of the design. A blank screen is a bug, not a neutral state."
    }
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

  timeline: [
    {
      year: "2026",
      title: "React & routing",
      body: "Components, state, forms, effects, then React Router. Rebuilt the portfolio as a routed SPA."
    },
    {
      year: "2025",
      title: "The web, properly",
      body: "Semantic HTML, responsive CSS, DOM events and fetch. First API-driven pages and GitHub Pages deploys."
    },
    {
      year: "2024",
      title: "First pages",
      body: "HTML and CSS lessons, an Instagram profile recreation, a quiz page and an animated login screen."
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
      items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "JWT auth", "Git"]
    },
    {
      group: "Tools & Interests",
      icon: "◇",
      items: ["GitHub Pages", "Vite", "Figma", "Accessibility", "Performance", "AI tooling"]
    }
  ],

  /* ----------------------------------------------------------
     Featured projects — each has its own /projects/:id page.
     ---------------------------------------------------------- */

  projects: [
    {
      id: "ai-travel-planner",
      title: "AI Travel Planner",
      category: "fullstack",
      label: "Full-stack",
      status: "In progress",
      symbol: "✈",
      year: "2026",
      role: "Team project · Team 19 · Backend & interface",
      description:
        "A travel planning application that turns a destination, budget and interests into an organised itinerary.",
      longDescription:
        "AI Travel Planner is a team concept that combines destination discovery with an AI assistant. Users describe the trip they want and the app proposes an itinerary, a budget split and places worth visiting. My part covered the Express API, the user and trip models, authentication middleware and the interface that reads the data. The backend is a small REST service: auth routes, travel routes, a PostgreSQL connection and JWT-protected endpoints.",
      highlights: [
        "Express REST API with JWT auth middleware",
        "PostgreSQL models for users and trips",
        "Travel routes for itineraries, budgets and destinations",
        "Responsive React client for small screens"
      ],
      tags: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
      repo: "https://github.com/Muxammadamin007/ai-travel-planner-backend",
      demo: "https://bahriddinoff01.github.io/ai-travel-planner/"
    },
    {
      id: "book-search",
      title: "Book Finder",
      category: "frontend",
      label: "Frontend",
      status: "Coursework",
      symbol: "▤",
      year: "2025",
      role: "Week 7 · Individual",
      description:
        "A search interface that queries a public book API and renders results as a responsive card grid.",
      longDescription:
        "A small app built to practise fetch, loading states and error handling. The search box is debounced, results render as cards and every empty or failed request has a clear message instead of a blank screen. It is deliberately framework-free: one HTML file, plain JavaScript and CSS.",
      highlights: [
        "Debounced search input",
        "Loading, empty and error states",
        "API data mapped into reusable cards",
        "Keyboard-friendly result grid"
      ],
      tags: ["JavaScript", "Fetch", "API", "CSS Grid"],
      repo: "https://github.com/Muxammadamin007/booksearch",
      demo: "https://muxammadamin007.github.io/booksearch/"
    },
    {
      id: "north-goods",
      title: "NORTH / GOODS",
      category: "frontend",
      label: "Frontend",
      status: "Coursework",
      symbol: "◫",
      year: "2026",
      role: "Week 11.2 · Individual",
      description:
        "A React storefront exercise built with Vite — product presentation, layout and responsive styling.",
      longDescription:
        "A storefront UI exercise used to practise React component structure and CSS layout outside a tutorial. The page is built as a set of small components with a clear visual hierarchy, a product-focused grid and a responsive shell that holds together on narrow screens.",
      highlights: [
        "Vite + React component structure",
        "Product-focused layout and typography",
        "Responsive CSS grid",
        "Deployed with GitHub Pages"
      ],
      tags: ["React", "Vite", "CSS", "Responsive Design"],
      repo: "https://github.com/Muxammadamin007/task11.2",
      demo: "https://muxammadamin007.github.io/task11.2/"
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
        "The portfolio itself: a React single-page app with routed pages, a data layer and an animated preloader.",
      longDescription:
        "The portfolio is where this course comes together. It started as a single HTML page and grew into a small system: a dark, grid-based visual language, a central data file, a shared layout and routed pages for Home, About, Projects, project detail and Contact. A preloader covers the first paint, and every project card reads from the same data source you are looking at now.",
      highlights: [
        "React Router routes for every page",
        "Central Data.jsx content layer",
        "Animated preloader and shared layout",
        "Custom dark visual system with reusable tokens"
      ],
      tags: ["React", "React Router", "Vite", "CSS"],
      repo: "https://github.com/Muxammadamin007/Portfolio",
      demo: "https://muxammadamin007.github.io/Portfolio/"
    },
    {
      id: "react-practice",
      title: "React Practice Suite",
      category: "coursework",
      label: "Coursework",
      symbol: "⚛",
      year: "2026",
      role: "Weeks 11 — 13 · Individual",
      description:
        "A collection of small React exercises: cards, counters, charts, notifications and routing.",
      longDescription:
        "Every week adds a new layer: components and props, then state and events, then forms, then effects and finally routing. The tasks are intentionally small so each concept stays visible, but they share one visual language so the whole archive reads as a single project. Components include Card, Container, Catalog, Chart, Counter, NotificationList and ProfileCard.",
      highlights: [
        "Reusable Card, Container and ProfileCard components",
        "Counter and notification state exercises",
        "Chart and catalogue layouts",
        "Later extended with React Router routes"
      ],
      tags: ["React", "Hooks", "Vite", "React Router"],
      repo: "https://github.com/Muxammadamin007/project_javascript",
      demo: "https://muxammadamin007.github.io/project_javascript/"
    },
    {
      id: "instagram-profile",
      title: "Instagram Profile",
      category: "frontend",
      label: "Frontend",
      status: "Practice",
      symbol: "◎",
      year: "2024",
      role: "Lesson 20 · Individual",
      description:
        "A pixel-conscious recreation of an Instagram profile page in plain HTML and CSS.",
      longDescription:
        "One of the first pages I tried to match against a real product. The exercise was about spacing: a profile header with stats and a bio, a responsive photo grid, hover states and typography that stays consistent at every width. No framework, no build step — just markup and CSS.",
      highlights: [
        "Profile header with stats and bio",
        "Responsive photo grid",
        "Hover states and consistent typography",
        "Pure HTML and CSS, no framework"
      ],
      tags: ["HTML", "CSS", "Responsive Design"],
      repo: "https://github.com/Muxammadamin007/20-lesson",
      demo: "https://muxammadamin007.github.io/20-lesson/"
    }
  ],

  /* ----------------------------------------------------------
     Full public GitHub archive — every repository on the account.
     `demo` is null when no working Pages site exists.
     ---------------------------------------------------------- */

  archive: [
    { name: "Portfolio", note: "Personal portfolio SPA — featured above", language: "CSS", year: "2026", demo: "https://muxammadamin007.github.io/Portfolio/", repo: "https://github.com/Muxammadamin007/Portfolio" },
    { name: "project_javascript", note: "Web Programming coursework archive — featured above", language: "HTML", year: "2026", demo: "https://muxammadamin007.github.io/project_javascript/", repo: "https://github.com/Muxammadamin007/project_javascript" },
    { name: "ai-travel-planner-backend", note: "Express + PostgreSQL API — featured above", language: "JavaScript", year: "2026", demo: null, repo: "https://github.com/Muxammadamin007/ai-travel-planner-backend" },
    { name: "task11.2", note: "NORTH / GOODS storefront — featured above", language: "JavaScript", year: "2026", demo: "https://muxammadamin007.github.io/task11.2/", repo: "https://github.com/Muxammadamin007/task11.2" },
    { name: "task11", note: "React components: cards, counters, charts", language: "JavaScript", year: "2026", demo: "https://muxammadamin007.github.io/task11/", repo: "https://github.com/Muxammadamin007/task11" },
    { name: "12.1task", note: "React state and events practice", language: "JavaScript", year: "2026", demo: "https://muxammadamin007.github.io/12.1task/", repo: "https://github.com/Muxammadamin007/12.1task" },
    { name: "webReactUsers", note: "Student profile card directory", language: "JavaScript", year: "2026", demo: "https://muxammadamin007.github.io/webReactUsers/", repo: "https://github.com/Muxammadamin007/webReactUsers" },
    { name: "booksearch", note: "Book Finder API app — featured above", language: "HTML", year: "2025", demo: "https://muxammadamin007.github.io/booksearch/", repo: "https://github.com/Muxammadamin007/booksearch" },
    { name: "week4", note: "HTML / CSS layout exercises", language: "HTML", year: "2025", demo: null, repo: "https://github.com/Muxammadamin007/week4" },
    { name: "week-2", note: "Early HTML / CSS exercises", language: "HTML", year: "2025", demo: null, repo: "https://github.com/Muxammadamin007/week-2" },
    { name: "week-2-2", note: "Responsive layout practice", language: "HTML", year: "2025", demo: null, repo: "https://github.com/Muxammadamin007/week-2-2" },
    { name: "week-1", note: "First HTML pages", language: "HTML", year: "2025", demo: null, repo: "https://github.com/Muxammadamin007/week-1" },
    { name: "web_programming", note: "Course notes and starter files", language: "—", year: "2025", demo: null, repo: "https://github.com/Muxammadamin007/web_programming" },
    { name: "clock", note: "React clock app", language: "JavaScript", year: "2025", demo: "https://muxammadamin007.github.io/clock/", repo: "https://github.com/Muxammadamin007/clock" },
    { name: "Khakimovs", note: "Interactive quiz page in Uzbek", language: "CSS", year: "2024", demo: "https://muxammadamin007.github.io/Khakimovs/", repo: "https://github.com/Muxammadamin007/Khakimovs" },
    { name: "32-lesson", note: "Image URL preview tool", language: "CSS", year: "2024", demo: "https://muxammadamin007.github.io/32-lesson/", repo: "https://github.com/Muxammadamin007/32-lesson" },
    { name: "telegram", note: "Telegram Stories UI recreation", language: "CSS", year: "2024", demo: "https://muxammadamin007.github.io/telegram/", repo: "https://github.com/Muxammadamin007/telegram" },
    { name: "22-lesson-hmwrk", note: "Image gallery homework", language: "JavaScript", year: "2024", demo: "https://muxammadamin007.github.io/22-lesson-hmwrk/", repo: "https://github.com/Muxammadamin007/22-lesson-hmwrk" },
    { name: "to-my-father", note: "Independence Day greeting page", language: "HTML", year: "2024", demo: "https://muxammadamin007.github.io/to-my-father/", repo: "https://github.com/Muxammadamin007/to-my-father" },
    { name: "20-lesson", note: "Instagram profile recreation — featured above", language: "CSS", year: "2024", demo: "https://muxammadamin007.github.io/20-lesson/", repo: "https://github.com/Muxammadamin007/20-lesson" },
    { name: "1-lesson-variables", note: "JavaScript variables — first lesson", language: "JavaScript", year: "2024", demo: "https://muxammadamin007.github.io/1-lesson-variables/", repo: "https://github.com/Muxammadamin007/1-lesson-variables" },
    { name: "colourful", note: "Animated login page", language: "CSS", year: "2024", demo: "https://muxammadamin007.github.io/colourful/", repo: "https://github.com/Muxammadamin007/colourful" },
    { name: "insyagram", note: "Instagram UI experiment", language: "—", year: "2024", demo: null, repo: "https://github.com/Muxammadamin007/insyagram" },
    { name: "JoKKeR", note: "Registration page", language: "—", year: "2024", demo: null, repo: "https://github.com/Muxammadamin007/JoKKeR" },
    { name: "mine", note: "Personal experiments", language: "—", year: "2024", demo: null, repo: "https://github.com/Muxammadamin007/mine" },
    { name: "19lesson", note: "HTML layout lesson", language: "HTML", year: "2024", demo: null, repo: "https://github.com/Muxammadamin007/19lesson" }
  ]
};
