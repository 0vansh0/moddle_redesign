const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

let currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";

root.setAttribute("data-theme", currentTheme);
updateThemeIcon();

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", currentTheme);
  updateThemeIcon();
});

function updateThemeIcon() {
  themeIcon.className = currentTheme === "dark" ? "fas fa-sun" : "fas fa-moon";
}

const profileBtn = document.getElementById("profileBtn");
const imageUpload = document.getElementById("imageUpload");
const profileImage = document.getElementById("profileImage");

profileBtn.addEventListener("click", () => {
  imageUpload.click();
});

imageUpload.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    profileImage.src = e.target.result;
  };
  reader.readAsDataURL(file);
});

function animateValue(element, start, end, duration, suffix = "") {
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = value + suffix;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

document.querySelectorAll("[data-count]").forEach((el) => {
  animateValue(el, 0, Number(el.dataset.count), 1200);
});

document.querySelectorAll("[data-progress]").forEach((el) => {
  animateValue(el, 0, Number(el.dataset.progress), 1400, "%");
});

const deadline = new Date(Date.now() + ((2 * 24 + 14) * 60 + 36) * 60 * 1000);

function updateCountdown() {
  const now = new Date();
  const diff = deadline - now;

  if (diff <= 0) {
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("mins").textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("mins").textContent = String(mins).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 60000);