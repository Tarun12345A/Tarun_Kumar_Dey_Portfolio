// Edit this file to update your core identity, headline, and quick facts.
// Everything here flows into the Hero, About, and Footer sections automatically.

export const personalData = {
  name: "Tarun Kumar Dey",
  initials: "TD",
  title: "Software Development Engineer",
  // Shown as a rotating/typing line in the Hero. Add or remove strings freely.
  rotatingTitles: [
    "Java Developer",
    "Full-Stack Developer",
    "M.Tech CSE Student",
    "Graph Theory Researcher",
  ],
  tagline: "Build. Debug. Ship. Repeat.",
  shortIntro:
    "M.Tech CSE student and backend-leaning full-stack developer with hands-on experience in Java, REST APIs, and responsive web apps — plus a published research paper applying graph theory to disaster evacuation routing.",
  aboutParagraphs: [
    "I'm an aspiring Software Development Engineer currently pursuing my M.Tech in Computer Science & Engineering at KIIT Deemed to be University, with no academic backlogs. I hold a B.Tech in CSE from Amity University, Kolkata.",
    "My hands-on experience spans Java backend components, REST APIs, and responsive web applications — with a track record of optimizing code performance, following Git/GitHub version-control workflows, and writing unit tests to keep software reliable.",
    "Outside of coursework, I applied graph theory to a real disaster-management problem, which led to an oral presentation at an international symposium in Bahrain.",
  ],
  location: "Bhubaneswar, Odisha, India",
  email: "tarunkumard972@gmail.com",
  phone: "+91 98324 50552",
  // Paths are relative to the /public folder, WITHOUT a leading slash.
  // They're resolved through src/utils/assetPath.js (asset()) at the point of
  // use, so they work correctly whether deployed at a domain root or a
  // GitHub Pages subpath like /Tarun_portfolio/.
  profileImage: "assets/images/profile.jpg",
  resume: "assets/resume/Tarun_Kumar_Dey_Resume.pdf",
  availability: "Open to internships & SDE-1 roles",
  languagesSpoken: ["English", "Bengali", "Hindi"],
  quickStats: [
    { label: "Java Modules Shipped", value: "15+" },
    { label: "Internship Competition", value: "1st" },
    { label: "Projects on GitHub", value: "6" },
    { label: "Research Paper (IET 2025)", value: "1" },
  ],
};
