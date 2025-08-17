// script.js
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => handleInput(button.textContent));
});

// Handle keyboard input
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if (!isNaN(key)) {
    // If it's a number (0-9)
    handleInput(key);
  } else if (["+", "-", "*", "/"].includes(key)) {
    handleInput(key);
  } else if (key === "Enter" || key === "=") {
    handleInput("=");
  } else if (key === "Backspace") {
    // Remove last character
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  } else if (key === "Delete" || key.toLowerCase() === "c") {
    handleInput("C");
  }
});

// Function to handle input
function handleInput(value) {
  if (value === "C") {
    currentInput = "";
    display.value = "";
  } else if (value === "=") {
    try {
      currentInput = eval(currentInput).toString();
      display.value = currentInput;
    } catch {
      display.value = "Error";
      currentInput = "";
    }
  } else {
    currentInput += value;
    display.value = currentInput;
  }
}
