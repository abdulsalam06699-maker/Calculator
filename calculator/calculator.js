 // State object to track the calculator's current values
const calculator = {
    displayValue: '0',
    firstOperand: null,
    waitingForSecondOperand: false,
    operator: null,
};

// Get the display element
const display = document.querySelector('.calculator-screen');

// Function to update the display
function updateDisplay() {
    display.value = calculator.displayValue;
}

// Function to handle digits and the decimal point
function inputDigit(digit) {
    const { displayValue, waitingForSecondOperand } = calculator;

    if (waitingForSecondOperand === true) {
        // Start a new number if an operator was just pressed
        calculator.displayValue = digit;
        calculator.waitingForSecondOperand = false;
    } else {
        // Append digit or replace '0'
        calculator.displayValue = displayValue === '0' ? digit : displayValue + digit;
    }
}

// Function to handle the decimal point
function inputDecimal(dot) {
    if (calculator.waitingForSecondOperand === true) {
        // Start a new number with "0." if starting with a decimal after an operator
        calculator.displayValue = '0.';
        calculator.waitingForSecondOperand = false;
        return;
    }

    if (!calculator.displayValue.includes(dot)) {
        calculator.displayValue += dot;
    }
}

// Function to handle all math operators (+, -, *, /)
function handleOperator(nextOperator) {
    const inputValue = parseFloat(calculator.displayValue);

    if (calculator.operator && calculator.waitingForSecondOperand) {
        // If an operator is already set, just update it to the new one (e.g., changing + to -)
        calculator.operator = nextOperator;
        return;
    }

    if (calculator.firstOperand === null) {
        // Set the current display value as the first operand
        calculator.firstOperand = inputValue;
    } else if (calculator.operator) {
        // If there's a pending calculation, execute it first
        const result = performCalculation(calculator.firstOperand, inputValue, calculator.operator);

        // Update display and store the result as the new first operand
        calculator.displayValue = String(result);
        calculator.firstOperand = result;
    }

    // Set the new operator and flag that we are ready for the second number
    calculator.waitingForSecondOperand = true;
    calculator.operator = nextOperator;
}

// Core function to execute the calculation
function performCalculation(firstOperand, secondOperand, operator) {
    switch (operator) {
        case '+':
            return firstOperand + secondOperand;
        case '-':
            return firstOperand - secondOperand;
        case '*':
            return firstOperand * secondOperand;
        case '/':
            // Handle division by zero
            if (secondOperand === 0) {
                return 'Error'; 
            }
            return firstOperand / secondOperand;
        case '=':
            // The equals sign doesn't actually need to re-calculate here,
            // as the logic handles it above.
            return secondOperand;
        default:
            return secondOperand;
    }
}

// Function to handle special functions (AC, +/-, %)
function handleFunction(value) {
    switch (value) {
        case 'AC': // All Clear (Reset everything)
            calculator.displayValue = '0';
            calculator.firstOperand = null;
            calculator.waitingForSecondOperand = false;
            calculator.operator = null;
            break;
        case '+/-': // Change Sign (Negate the current number)
            calculator.displayValue = String(parseFloat(calculator.displayValue) * -1);
            break;
        case '%': // Percentage
            // Calculates the percentage value (e.g., 50 * 0.01)
            calculator.displayValue = String(parseFloat(calculator.displayValue) / 100);
            break;
    }
}

// Event listener for all button clicks
const keys = document.querySelector('.calculator-keys');
keys.addEventListener('click', (event) => {
    const { target } = event;
    if (!target.matches('button')) {
        return;
    }

    const value = target.value;

    if (target.classList.contains('operator') && value !== '=') {
        handleOperator(value);
    } else if (value === '=') {
        // Force calculation when '=' is pressed
        handleOperator(calculator.operator);
        // Clear the operator so subsequent number input starts a new calculation
        calculator.operator = null; 
    } else if (target.classList.contains('function')) {
        handleFunction(value);
    } else if (target.classList.contains('decimal')) {
        inputDecimal(value);
    } else {
        inputDigit(value);
    }

    updateDisplay();
});

// Initialize display
updateDisplay();