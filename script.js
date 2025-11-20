let value = 0;
const valueDisplay = document.getElementById("value");

function updateDisplay() {
  valueDisplay.textContent = value;

  // Animasi pop
  valueDisplay.classList.add("animate");
  setTimeout(() => {
    valueDisplay.classList.remove("animate");
  }, 200);
}

// Counter buttons
document.getElementById("btn-plus").onclick = () => {
  value++;
  updateDisplay();
};

document.getElementById("btn-minus").onclick = () => {
  value--;
  updateDisplay();
};

document.getElementById("btn-reset").onclick = () => {
  value = 0;
  updateDisplay();
};

// Dark mode toggle
const toggleButton = document.getElementById("dark-mode-toggle");

toggleButton.onclick = () => {
  document.body.classList.toggle("dark");

  toggleButton.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
};
