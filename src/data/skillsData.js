// Skills are grouped by category. To add a skill, add an object to the
// matching category's `skills` array. To add a new category, add a new
// object to this top-level array — the Skills section renders it automatically.
//
// level is optional: "Beginner" | "Intermediate" | "Advanced" | "Expert"

export const skillsData = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", level: "Advanced" },
      { name: "Python", level: "Intermediate" },
      { name: "C++", level: "Intermediate" },
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "HTML", level: "Advanced" },
      { name: "CSS", level: "Advanced" },
      { name: "JavaScript", level: "Advanced" },
      { name: "React", level: "Intermediate" },
    ],
  },
  {
    category: "Backend Development",
    skills: [
      { name: "JSP", level: "Intermediate" },
      { name: "Node.js", level: "Intermediate" },
      { name: "REST APIs", level: "Advanced" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "SQL", level: "Advanced" },
      { name: "DBMS", level: "Advanced" },
    ],
  },
  {
    category: "Core CS & Tools",
    skills: [
      { name: "Data Structures & Algorithms", level: "Advanced" },
      { name: "Object-Oriented Programming", level: "Advanced" },
      { name: "Operating Systems", level: "Intermediate" },
      { name: "Git", level: "Advanced" },
      { name: "GitHub", level: "Advanced" },
      { name: "Unit Testing", level: "Advanced" },
    ],
  },
  {
    category: "Data Science",
    skills: [
      { name: "Data Analysis (Python)", level: "Intermediate" },
      { name: "Jupyter Notebooks", level: "Intermediate" },
    ],
  },
];
