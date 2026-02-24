const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (button.classList.contains("clear")) {
            clearDisplay();
        } 
        else if (button.classList.contains("equal")) {
            calculateResult();
        } 
        else {
            appendValue(value);
        }
    });
});

// Append value to display
function appendValue(value) {
    currentInput += value;
    display.value = currentInput;
}

// Clear display
function clearDisplay() {
    currentInput = "";
    display.value = "";
}

// Calculate result with error handling
function calculateResult() {
    try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
    } catch {
        display.value = "Error";
        currentInput = "";
    }
}

// Keyboard input handling
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" || key === "-" ||
        key === "*" || key === "/" ||
        key === "."
    ) {
        appendValue(key);
    }

    if (key === "Enter") {
        calculateResult();
    }

    if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    }

    if (key === "Escape") {
        clearDisplay();
    }
});