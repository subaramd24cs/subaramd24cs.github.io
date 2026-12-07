// Personal details are intentionally left blank until you add the real values.
const contactEmail = "";
const resumeFile = "resume/resume.pdf";

const root = document.documentElement;
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const yearLabel = document.querySelector("#current-year");
const backToTop = document.querySelector(".back-to-top");

function setTheme(theme) {
  const isDark = theme === "dark";
  root.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.querySelector(".theme-icon").innerHTML = isDark
    ? '<path d="M20.9 13A8.5 8.5 0 0 1 11 3.1 8.5 8.5 0 1 0 20.9 13Z"></path>'
    : '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path>';
}

const storedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(storedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
});

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  navLinks.classList.toggle("open", open);
});

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("open");
}

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Cycle concise role descriptions using a lightweight character-by-character effect.
const roles = ["Building for the web", "Learning full stack", "Exploring Python & AI"];
const typedText = document.querySelector(".typed-text");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let roleIndex = 0;

if (!reduceMotion.matches) {
  let characterIndex = roles[0].length;
  let deleting = true;

  function typeRole() {
    const role = roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    typedText.textContent = role.slice(0, characterIndex);

    let delay = deleting ? 38 : 72;
    if (!deleting && characterIndex === role.length) {
      deleting = true;
      delay = 1250;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 260;
    }

    window.setTimeout(typeRole, delay);
  }

  window.setTimeout(typeRole, 1300);
}

// Reveal sections as they enter the viewport, with a safe fallback for older browsers.
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// Highlight the current section in the desktop and mobile navigation.
const navAnchors = [...navLinks.querySelectorAll('a[href^="#"]')];
const sections = navAnchors
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });
  sections.forEach((section) => sectionObserver.observe(section));
}

// Project cards only match a technology after real stack details are added to data-technologies.
const projectFilters = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterFeedback = document.querySelector("#filter-feedback");

projectFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    projectFilters.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      const technologies = card.dataset.technologies.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const visible = filter === "all" || technologies.includes(filter);
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    const filterLabel = button.textContent.trim();
    filterFeedback.textContent = filter !== "all" && visibleCount === 0
      ? `No projects are tagged with ${filterLabel} yet. Add the confirmed stack to a project's data-technologies attribute.`
      : "";
  });
});

// Keep the floating control visible after scrolling down the page.
function updateBackToTop() {
  const visible = window.scrollY > 420;
  backToTop.classList.toggle("visible", visible);
  backToTop.setAttribute("aria-hidden", String(!visible));
  backToTop.tabIndex = visible ? 0 : -1;
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
updateBackToTop();
yearLabel.textContent = new Date().getFullYear();

// A static site cannot deliver form messages; mailto is used only if a real address is configured.
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formFeedback.textContent = "";

  if (!contactForm.reportValidity()) {
    formFeedback.textContent = "Please fill in all fields and enter a valid email address.";
    return;
  }

  if (!contactEmail) {
    formFeedback.textContent = "Your message is ready, but no contact email is configured. Add your address near the top of script.js.";
    return;
  }

  const formData = new FormData(contactForm);
  const subject = `Portfolio message from ${formData.get("name")}`;
  const body = `${formData.get("message")}\n\nReply to: ${formData.get("email")}`;
  window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Check that a real PDF exists before navigating; never show a broken download.
const resumeLinks = document.querySelectorAll("[data-resume-link]");
resumeLinks.forEach((link) => {
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    const feedback = link.closest(".hero-copy, .resume-actions").querySelector(".resume-feedback");
    feedback.textContent = "Checking for the resume…";

    try {
      const response = await fetch(resumeFile, { method: "HEAD", cache: "no-store" });
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok || !contentType.toLowerCase().includes("pdf")) {
        feedback.textContent = "Resume not added yet. Place your PDF at resume/resume.pdf to enable the download.";
        return;
      }
      const download = document.createElement("a");
      download.href = resumeFile;
      download.download = "resume.pdf";
      document.body.append(download);
      download.click();
      download.remove();
    } catch (error) {
      feedback.textContent = window.location.protocol === "file:"
        ? "Run the site through a local web server to check resume/resume.pdf."
        : "Could not check the resume file. Please try again.";
    }
  });
});
