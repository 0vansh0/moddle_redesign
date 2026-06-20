const messages = [
  "Initializing...",
  "Loading dashboard...",
  "Syncing course data...",
  "Preparing workspace..."
];

const statusText = document.getElementById("statusText");
let index = 0;

const statusInterval = setInterval(() => {
  index = (index + 1) % messages.length;
  statusText.textContent = messages[index];
}, 1400);

setTimeout(() => {
  clearInterval(statusInterval);
  window.location.href = "main_page.html";
}, 6000);