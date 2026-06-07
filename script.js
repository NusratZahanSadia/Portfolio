const spotlight = document.querySelector(".spotlight");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const sections = navLinks
  .map((link) => document.getElementById(link.dataset.section))
  .filter(Boolean);

window.addEventListener("mousemove", (event) => {
  if (!spotlight) return;
  spotlight.style.setProperty("--mouse-x", `${event.clientX}px`);
  spotlight.style.setProperty("--mouse-y", `${event.clientY}px`);
});

const setActiveSection = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.section === id);
  });
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible?.target?.id) {
        setActiveSection(visible.target.id);
      }
    },
    {
      root: null,
      rootMargin: "-20% 0px -65% 0px",
      threshold: [0.1, 0.2, 0.3, 0.4, 0.5],
    },
  );

  sections.forEach((section) => observer.observe(section));
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setActiveSection(link.dataset.section);
  });
});
