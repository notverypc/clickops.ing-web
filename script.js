const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function updateToggleLabel() {
  themeToggle.textContent = root.classList.contains("dark") ? "Light mode" : "Dark mode";
}

function storedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

themeToggle.addEventListener("click", () => {
  const isDark = root.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the theme still applies for this page.
  }
  updateToggleLabel();
});

// Follow the system's light or dark setting as it changes, until a theme is chosen here.
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  if (storedTheme()) return;
  root.classList.toggle("dark", event.matches);
  updateToggleLabel();
});

updateToggleLabel();
