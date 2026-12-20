const body = document.body;
const themeToggle = document.querySelector(".theme-toggle");
let storedTheme;
try { storedTheme = localStorage.getItem("theme"); } catch (_) {}
const dark = storedTheme === "dark" || (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
function setTheme(enabled) {
  body.classList.toggle("dark", enabled);
  themeToggle.setAttribute("aria-label", enabled ? "Switch to light theme" : "Switch to dark theme");
  themeToggle.setAttribute("aria-pressed", String(enabled));
  document.querySelector('meta[name="theme-color"]').content = enabled ? "#101923" : "#f6f8fa";
}
setTheme(dark);
themeToggle.addEventListener("click", () => {
  const enabled = !body.classList.contains("dark");
  setTheme(enabled);
  try { localStorage.setItem("theme", enabled ? "dark" : "light"); } catch (_) {}
});
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
function closeMenu() {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
document.querySelector("#year").textContent = new Date().getFullYear();
const emailParts = ["antigen_backing.4s", "icloud.com"];
document.querySelectorAll("[data-email-trigger]").forEach(trigger => {
  trigger.addEventListener("click", () => {
    const email = emailParts.join("@");
    const link = document.createElement("a");
    link.className = trigger.className;
    link.href = "mailto:" + email;
    link.textContent = email;
    trigger.replaceWith(link);
    link.focus();
  });
});
