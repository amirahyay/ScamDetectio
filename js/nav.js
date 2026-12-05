// Mobile menu toggle shared by all pages
const toggle = document.querySelector(".nav-toggle");
const list = document.getElementById("nav-list");

toggle.addEventListener("click", () => {
  const open = list.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && list.classList.contains("open")) {
    list.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus();
  }
});
