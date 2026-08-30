# Tarun Kumar Dey — Developer Portfolio

A modern, fully responsive personal portfolio built with **React + Vite**.
All content lives in centralized data files under `src/data/` — you never
need to touch the components to update your information.

---

## 1. Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production (e.g. to deploy on Vercel, Netlify, or GitHub Pages):

```bash
npm run build
```

This outputs a static site to the `dist/` folder, which you can deploy anywhere.

---

## 2. Project structure

```
src/
├── components/       # UI only — no hardcoded personal content
│   ├── Navbar/
│   ├── Hero/
│   ├── About/
│   ├── Skills/
│   ├── Education/
│   ├── Experience/
│   ├── Projects/
│   ├── Research/
│   ├── Achievements/
│   ├── Certificates/
│   ├── Contact/
│   ├── Footer/
│   └── common/        # Reusable: Section, SectionHeading, Button, Badge, Card
│
├── data/               # <-- EDIT THESE FILES to update your content
│   ├── personalData.js
│   ├── socialLinks.js
│   ├── skillsData.js
│   ├── educationData.js
│   ├── experienceData.js
│   ├── projectsData.js
│   ├── researchData.js
│   ├── achievementsData.js
│   └── certificatesData.js
│
├── hooks/              # useTheme, useActiveSection, useScrollReveal
├── utils/              # scrollTo.js, icons.jsx
├── styles/globals.css  # design tokens (CSS variables) + shared styles
├── App.jsx
└── main.jsx

public/
└── assets/
    ├── images/          # profile photo, project screenshots, logos
    └── resume/           # your resume PDF
```

---

## 3. How to update your content

### Personal info, headline, resume link
Open `src/data/personalData.js` and edit the fields directly:

```js
export const personalData = {
  name: "Your Name",
  title: "Software Developer",
  rotatingTitles: ["Java Developer", "Web Developer"],
  email: "you@example.com",
  resume: "/assets/resume/your-resume.pdf",
  // ...
};
```

### Profile image
1. Drop your photo into `public/assets/images/` (e.g. `profile.jpg`).
2. In `src/data/personalData.js`, set `profileImage: "/assets/images/profile.jpg"`.
   If left as an empty string, the Hero shows your initials instead — no image required.

### Skills
Open `src/data/skillsData.js`. Each category is an object with a `skills` array:

```js
{
  category: "Programming Languages",
  skills: [{ name: "Rust", level: "Beginner" }],
}
```

Add a new skill → push a new object into the right category's `skills` array.
Add a new category → push a new object into the top-level array. No component changes needed.

### Education
Edit `src/data/educationData.js`. Add a new object to the array for each degree
(most recent first). Fields: `institution`, `degree`, `department`, `startYear`,
`endYear`, `cgpa`, `description`, `logo`.

### Experience
Edit `src/data/experienceData.js`. Add a new object per role. Fields include
`role`, `company`, `employmentType`, `startDate`, `endDate`, `location`,
`responsibilities` (array of bullet points), and `technologies` (array).

### Projects — the most important section
Edit `src/data/projectsData.js`:

```js
{
  id: 7,
  title: "My New Project",
  description: "What it does and why it matters.",
  image: "/assets/images/my-project.png",
  technologies: ["React", "Node.js"],
  github: "https://github.com/you/repo",
  liveDemo: "https://my-project.live",
  featured: false,
  category: "Web Development",
  date: "2026",
}
```

Just add the object — it automatically appears in the grid, respects the
category filter buttons, and works in the details modal. To feature a project
(renders larger), set `featured: true`. To add a brand-new filter category,
just use a new string in `category` — the filter bar updates itself from the
data (see `projectCategories` at the bottom of the file).

### Research / Publications
Edit `src/data/researchData.js`. Add one object per paper with `title`,
`venue`, `location`, `date`, `authors` (array), `description`, `link`, and
`presentationInfo`.

### Achievements
Edit `src/data/achievementsData.js`. Add one object per award with `title`,
`organization`, `description`, `date`, `type`, and optional `certificateLink`.

### Certificates
Edit `src/data/certificatesData.js`. Add one object per certificate with
`name`, `organization`, `issueDate`, `credentialLink`, `image`, and
`relatedSkills` (array).

### Social links
Edit `src/data/socialLinks.js`. Each entry needs `id`, `label`, `url`, and an
`icon` key that matches one exported from `src/utils/icons.jsx`
(`github`, `linkedin`, `mail`, `phone` are included — add more SVGs there if needed).

### Resume file
Replace `public/assets/resume/Tarun_Kumar_Dey_Resume.pdf` with your own PDF
(keep the same filename, or update the `resume` path in `personalData.js`).

### Theme colors
All colors are CSS variables defined once in `src/styles/globals.css`, under
`:root, [data-theme="dark"]` and `[data-theme="light"]`. Change a variable
there and it updates everywhere in the site — no need to touch component CSS.

```css
[data-theme="dark"] {
  --amber: #f2a93b;   /* primary accent */
  --teal: #4fd1c5;    /* secondary accent */
  --bg: #0b1220;       /* page background */
}
```

---

## 4. Dark / light mode

- Toggled from the sun/moon icon in the navbar.
- Persists your choice in `localStorage` (`portfolio-theme` key).
- On first visit (no saved preference), it follows the visitor's OS
  `prefers-color-scheme` setting.

---

## 5. Contact form — sending real emails

The form sends emails via [Formspree](https://formspree.io), a free service
that forwards submissions to your inbox with no backend code. The endpoint
is read from an **environment variable**, not hardcoded in the source —
this keeps your actual endpoint out of the committed code and makes it a
one-line change if you ever need to swap it.

**One-time setup (5 minutes):**
1. Go to formspree.io and sign up free (50 submissions/month on the free tier).
2. Create a new form, set the destination to your email.
3. Copy the endpoint it gives you — looks like `https://formspree.io/f/xxxxxxxx`.
4. In the project root (same folder as `package.json`), copy `.env.example`
   to a new file named `.env`, and paste your endpoint in:
   ```
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   ```
5. Run `npm run dev` (or `npm run deploy` for production) — Vite reads
   `.env` automatically.
6. Submit the form once from your live site — Formspree emails you a
   one-time confirmation link you must click to activate it.

**Important:** `.env` is intentionally gitignored — it's never pushed to
GitHub. Vite "bakes" the value into the built JavaScript at build time, so
you just need the `.env` file present locally whenever you run
`npm run deploy`. This is safe to do even though the endpoint ends up
visible in the built code: Formspree endpoints only accept POST requests
and forward to your verified email — they're not a secret credential.

Until `.env` is set up, the form shows a clear on-screen message asking
visitors to email you directly instead of silently failing or pretending
to send mail it can't send.

---

## 6. Adding a brand-new section

1. Create a folder in `src/components/YourSection/` with `YourSection.jsx`
   and `YourSection.css`.
2. Create a matching data file in `src/data/yourSectionData.js` if it holds
   list content.
3. Import and render `<YourSection />` inside `src/App.jsx`.
4. Add a nav entry in `src/components/Navbar/Navbar.jsx`'s `NAV_ITEMS` array
   (`{ id: "yoursection", label: "Your Section" }`) — the active-link
   highlighting and smooth scroll work automatically.

---

## 8. Deploying (GitHub Pages)

This project is already configured for GitHub Pages under `/Tarun_Kumar_Dey_Portfolio/`:

```bash
npm install
npm run deploy
```

`npm run deploy` builds the site and pushes `dist/` to a `gh-pages` branch
automatically (via the `gh-pages` package). Then, on GitHub:
**Settings → Pages → Source → Deploy from a branch → `gh-pages` / `(root)`**.

Your live URL: `https://Tarun12345A.github.io/Tarun_Kumar_Dey_Portfolio/`

If you ever rename the repo, update **both**:
1. `base` in `vite.config.js`
2. `homepage` in `package.json`

to match the new repo name — otherwise assets (resume, images) will 404.

---

## 9. Accessibility & UX features included

- Skip-to-content link (Tab on page load to see it)
- Visible focus rings on all interactive elements
- Escape key closes the mobile menu, project modal, and image lightbox
- Focus is trapped inside open modals/lightbox and restored on close
- Background scroll locks while any modal/lightbox is open
- `prefers-reduced-motion` is respected throughout (typing effect, canvas graph, scroll reveal, back-to-top)
- All icon-only buttons have `aria-label`s
- Images use `loading="lazy"` and a graceful placeholder fallback if a path is missing or fails to load — never a broken image icon

---


## 10. Navbar features

- Icons on every nav link, both desktop and mobile
- A sliding gradient indicator glides beneath the active link as you scroll
- On mobile/tablet (≤900px), the menu opens as a **right-side drawer**
  covering roughly 78% of the width (max 320px) — not the full screen — with
  a dimmed, click-to-close backdrop over the rest
- The drawer is rendered through a React Portal directly into
  `document.body`. This matters: the navbar uses `backdrop-filter` for its
  glass effect, and per the CSS spec, `backdrop-filter` makes an element the
  *containing block* for any `position: fixed` descendants — without the
  portal, the drawer's height would resolve against the ~66px navbar instead
  of the full viewport, which is exactly the "nav links missing" bug this
  fixes.
- Escape key, backdrop click, and Tab-trapping all work correctly inside
  the open drawer; background scroll locks while it's open
- A "Resume" quick-download button lives directly in the navbar
- The bar gains a subtle shadow/border once you scroll past the top
- All icon-only buttons (burger, close, theme toggle) are at least 44×44px
  on mobile for comfortable tapping

---

Built with React + Vite. No unnecessary dependencies — icons are hand-rolled
SVGs, and the Hero's node-graph animation is plain Canvas, so the whole
project stays lightweight and easy to read.
