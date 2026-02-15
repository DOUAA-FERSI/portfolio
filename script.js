const KEY = "theme"; // "light" | "dark"

const toggle = document.getElementById("themeToggle");
const themeImg = document.getElementById("themeImg");

function applyTheme(theme) {
  // light => نزيدو class light
  document.body.classList.toggle("light", theme === "light");

  // بدّل الصورة حسب الثيم
  if (themeImg) {
    themeImg.src = (theme === "light") ? "sun.png" : "lune.png";
  }
}

// ✅ طبّق الثيم المحفوظ أول ما الصفحة تجهز
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem(KEY) || "dark";
  applyTheme(saved);

  // ✅ Active link
  const links = document.querySelectorAll(".nav-links a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    link.classList.remove("active");
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) link.classList.add("active");
  });
});

// ✅ كي تكليكي على الزرّ: بدّل وثبّت في localStorage
if (toggle) {
  toggle.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light");
    const next = isLight ? "dark" : "light";
    localStorage.setItem(KEY, next);
    applyTheme(next);
  });
}