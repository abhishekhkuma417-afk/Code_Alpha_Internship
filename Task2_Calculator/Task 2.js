
const display = document.getElementById("display");
const previousOperand = document.getElementById("previous-operand");

const buttons = document.querySelectorAll("button");

let currentInput = "0";
let firstOperand = null;
let operator = null;
let shouldReset = false;

// Update Display
function updateDisplay() {
    display.value = currentInput;
}

// Clear All
function clearCalculator() {

    currentInput = "0";
    firstOperand = null;
    operator = null;
    shouldReset = false;

    previousOperand.textContent = "";

    updateDisplay();
}

// Delete Last Digit
function deleteDigit() {

    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }

    updateDisplay();
}

// Add Number
function appendNumber(number) {

    if (shouldReset) {
        currentInput = "0";
        shouldReset = false;
    }

    if (number === "." && currentInput.includes(".")) {
        return;
    }

    if (number === "." && currentInput === "-0") {
        currentInput = "-0.";
    } else if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else if (currentInput === "-0" && number !== ".") {
        currentInput = "-" + number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Select Operator
function chooseOperator(selectedOperator) {

    if (operator !== null && !shouldReset) {
        calculate();
    }

    firstOperand = Number(currentInput);
    operator = selectedOperator;

    previousOperand.textContent =
        firstOperand + " " + selectedOperator;

    shouldReset = true;
}

// Calculate Result
function calculate() {

    if (operator === null || shouldReset) {
        return;
    }

    const secondOperand = Number(currentInput);
    let result;

    switch (operator) {

        case "+":
            result = firstOperand + secondOperand;
            break;

        case "-":
            result = firstOperand - secondOperand;
            break;

        case "*":
            result = firstOperand * secondOperand;
            break;

        case "/":
            if (secondOperand === 0) {
                currentInput = "Error";
                previousOperand.textContent = "Cannot divide by zero";

                operator = null;
                firstOperand = null;
                shouldReset = true;

                updateDisplay();
                return;
            }

            result = firstOperand / secondOperand;
            break;
    }

    // Remove unnecessary decimal digits
    currentInput = String(Number(result.toPrecision(12)));

    previousOperand.textContent =
        firstOperand + " " + operator + " " + secondOperand + " =";

    firstOperand = null;
    operator = null;
    shouldReset = true;

    updateDisplay();
}

// Percentage
function percentage() {

    currentInput = String(Number(currentInput) / 100);

    updateDisplay();
}

// Change Positive / Negative
function changeSign() {

    if (currentInput === "0" || currentInput === "Error") {
        return;
    }

    currentInput = String(Number(currentInput) * -1);

    updateDisplay();
}

// Button Click Events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        }

        else if (action === "delete") {
            deleteDigit();
        }

        else if (action === "calculate") {
            calculate();
        }

        else if (action === "sign") {
            changeSign();
        }

        else if (value === "%") {
            percentage();
        }

        else if (["+", "-", "*", "/"].includes(value)) {
            chooseOperator(value);
        }

        else if (value !== undefined) {
            appendNumber(value);
        }

    });

});

// Keyboard Support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        appendNumber(key);
    }

    else if (key === ".") {
        appendNumber(".");
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteDigit();
    }

    else if (key === "Escape") {
        clearCalculator();
    }

    else if (key === "%") {
        percentage();
    }

});
