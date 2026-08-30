// Add a new object to this array for each project. `category` powers the
// filter buttons in the Projects section, and `featured: true` makes a
// project display larger in the grid.

// `image` paths are resolved through src/utils/assetPath.js at the point of
// use so they work under the GitHub Pages subpath. Swap in real screenshots
// by dropping files into public/assets/images/projects/ and updating the
// path here — leave "" to fall back to the built-in placeholder graphic.
export const projectsData = [
  {
    id: 1,
    title: "Mind-Body-Check — Health Assessment Web App",
    description:
      "Full-stack health evaluation tool analyzing 15 distinct biometric indicators, with authentication and database operations. Backend JSP/SQL schemas and RESTful data handlers built as part of a 5-member agile team.",
    image: "",
    problem:
      "People often track health indicators (weight, blood pressure, activity, etc.) across scattered notes or apps with no unified view, making it hard to spot patterns over time.",
    solution:
      "Built a single web app where users log in securely and record 15 biometric indicators in one place, with a JSP/SQL backend handling authentication and structured data storage.",
    outcome:
      "Delivered as a working full-stack app by a 5-member team, covering the complete flow from user authentication through data entry to a summarized health assessment view.",
    highlights: [
      "Authenticated user accounts with secure login",
      "15 biometric indicators evaluated per assessment",
      "JSP/SQL backend with RESTful data handlers",
      "Built collaboratively in a 5-member agile team",
    ],
    technologies: ["Java", "JSP", "SQL", "REST APIs", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/Tarun12345A/MindBodyCheck",
    liveDemo: "",
    featured: true,
    category: "Full-Stack",
    date: "2024",
  },
  {
    id: 2,
    title: "Personal Blog Website",
    description:
      "Responsive personal blog built with modern frontend tooling and hosted on GitHub Pages, with structured UI components and smooth navigation across devices.",
    image: "",
    problem:
      "Wanted a lightweight, fast-loading place to publish personal writing without the overhead of a full CMS or backend.",
    solution:
      "Built a static, component-structured blog with HTML/CSS/JavaScript and deployed it directly to GitHub Pages for zero-cost, zero-maintenance hosting.",
    outcome:
      "A fully responsive site that loads quickly on both mobile and desktop, with reusable UI components that make adding new posts straightforward.",
    highlights: [
      "Fully responsive across mobile, tablet, and desktop",
      "Deployed and hosted on GitHub Pages",
      "Reusable, structured UI components",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Tarun12345A",
    liveDemo: "",
    featured: true,
    category: "Web Development",
    date: "2024",
  },
  {
    id: 3,
    title: "Quiz App",
    description:
      "Interactive JavaScript quiz application with dynamic question flow and score tracking, built to sharpen DOM manipulation and state-handling fundamentals.",
    image: "",
    technologies: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/Tarun12345A/Quiz-app",
    liveDemo: "",
    featured: false,
    category: "JavaScript",
    date: "2023",
  },
  {
    id: 4,
    title: "Car Driving Game",
    description:
      "A C++ car driving simulation exploring real-time input handling and basic game-loop mechanics from the ground up, without a game engine.",
    image: "",
    technologies: ["C++"],
    github: "https://github.com/Tarun12345A/car-game-",
    liveDemo: "",
    featured: false,
    category: "Systems / C++",
    date: "2023",
  },
  {
    id: 5,
    title: "Restaurant Site Clone",
    description:
      "Pixel-focused clone of a restaurant website built to practice responsive layout techniques and faithful UI replication in pure CSS.",
    image: "",
    technologies: ["HTML", "CSS"],
    github: "https://github.com/Tarun12345A/Atri-restaurante-clone-main",
    liveDemo: "",
    featured: false,
    category: "Web Development",
    date: "2023",
  },
  {
    id: 6,
    title: "APL Lab — Data Analytics Notebooks",
    description:
      "Jupyter notebooks from applied data science coursework — data cleaning, exploratory analysis, and Python-based analytics exercises.",
    image: "",
    problem:
      "Coursework required hands-on practice turning raw, messy datasets into clean, analyzable data and drawing conclusions from them.",
    solution:
      "Worked through a series of Jupyter notebooks covering data cleaning, preprocessing, and exploratory data analysis techniques in Python.",
    outcome:
      "A documented set of notebooks demonstrating each technique step by step, usable as a reference for applying the same methods to new datasets.",
    highlights: [
      "Data cleaning and preprocessing exercises",
      "Exploratory data analysis in Python",
      "Coursework notebooks documenting each technique",
    ],
    technologies: ["Python", "Jupyter"],
    github: "https://github.com/Tarun12345A/APL_Lab",
    liveDemo: "",
    featured: true,
    category: "Data Science",
    date: "2023",
  },
];

// Derived list of unique categories, always in sync with the data above.
export const projectCategories = [
  "All",
  ...Array.from(new Set(projectsData.map((p) => p.category))),
];
