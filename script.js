document.documentElement.classList.add("js-enabled");

const root = document.documentElement;
const progressBar = document.getElementById("reading-progress");
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = themeToggle.querySelector(".theme-toggle__label");
const themeIcon = themeToggle.querySelector(".theme-toggle__icon");
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  const isEvening = theme === "evening";
  root.dataset.theme = isEvening ? "evening" : "day";
  themeToggle.setAttribute("aria-pressed", String(isEvening));
  themeToggle.setAttribute(
    "aria-label",
    isEvening ? "Switch to daytime mode" : "Switch to evening mode",
  );
  themeLabel.textContent = isEvening ? "Daytime" : "Evening";
  themeIcon.textContent = isEvening ? "☀" : "☾";
  themeColor.setAttribute("content", isEvening ? "#1a1918" : "#faf9f6");
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("a-final-note-theme");
} catch (error) {
  console.warn("Theme preference could not be read from local storage.", error);
}
setTheme(savedTheme === "evening" ? "evening" : "day");

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "evening" ? "day" : "evening";
  setTheme(nextTheme);
  try {
    localStorage.setItem("a-final-note-theme", nextTheme);
  } catch (error) {
    console.warn("Theme preference could not be saved to local storage.", error);
  }
});

function updateReadingProgress() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  progressBar.style.width = `${Math.min(1, Math.max(0, progress)) * 100}%`;
}

window.addEventListener("scroll", updateReadingProgress, { passive: true });
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
