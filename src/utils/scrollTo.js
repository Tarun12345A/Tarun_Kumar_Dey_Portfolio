// Smooth-scrolls to a section by id, accounting for the sticky navbar height.
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navbarOffset = 84;
  const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
  window.scrollTo({ top, behavior: "smooth" });
}
