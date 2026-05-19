// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get display element
    const display = document.getElementById('display');
    
    // Get all buttons
    const buttons = document.querySelectorAll('.buttons button');
    
    // Variables to store calculation state
    let currentInput = '0';
    let previousInput = '';
    let operator = null;
    let waitingForOperand = false;
    let shouldResetDisplay = false;
    
    // Update display function
    function updateDisplay() {
        display.value = currentInput;
    }
    
    // Perform calculation
    function calculate() {
        if (previousInput !== '' && operator !== null && !waitingForOperand) {
            const prev = parseFloat(previousInput);
            const current = parseFloat(currentInput);
            let result = 0;
            
            switch (operator) {
                case '+':
                    result = prev + current;
                    break;
                case '-':
                    result = prev - current;
                    break;
                case '*':
                    result = prev * current;
                    break;
                case '/':
                    if (current === 0) {
                        display.value = 'Error';
                        resetCalculator();
                        return;
                    }
                    result = prev / current;
                    break;
                case '%':
                    result = prev % current;
                    break;
                default:
                    return;
            }
            
            // Handle decimal precision
            result = Math.round(result * 1000000) / 1000000;
            
            currentInput = result.toString();
            previousInput = '';
            operator = null;
            waitingForOperand = true;
            shouldResetDisplay = true;
            updateDisplay();
        }
    }
    
    // Reset calculator
    function resetCalculator() {
        currentInput = '0';
        previousInput = '';
        operator = null;
        waitingForOperand = false;
        shouldResetDisplay = false;
        updateDisplay();
    }
    
    // Clear last character (backspace)
    function backspace() {
        if (currentInput.length === 1 || (currentInput === 'Error')) {
            currentInput = '0';
            shouldResetDisplay = false;
        } else {
            currentInput = currentInput.slice(0, -1);
        }
        updateDisplay();
    }
    
    // Handle number input
    function inputNumber(number) {
        if (shouldResetDisplay) {
            currentInput = number;
            shouldResetDisplay = false;
        } else if (currentInput === '0' && number !== '.') {
            currentInput = number;
        } else {
            currentInput += number;
        }
        waitingForOperand = false;
        updateDisplay();
    }
    
    // Handle decimal point
    function inputDecimal() {
        if (shouldResetDisplay) {
            currentInput = '0.';
            shouldResetDisplay = false;
        } else if (!currentInput.includes('.')) {
            currentInput += '.';
        }
        updateDisplay();
    }
    
    // Handle operator input
    function inputOperator(op) {
        if (operator !== null && !waitingForOperand) {
            calculate();
        } else if (previousInput !== '' && waitingForOperand) {
            operator = op;
            return;
        }
        
        previousInput = currentInput;
        operator = op;
        waitingForOperand = true;
        shouldResetDisplay = true;
    }
    
    // Button click handler
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent;
            
            // Handle different button types
            switch (buttonText) {
                case 'C':
                    resetCalculator();
                    break;
                case '⌫':
                    backspace();
                    break;
                case '=':
                    calculate();
                    waitingForOperand = true;
                    shouldResetDisplay = true;
                    break;
                case '+':
                case '-':
                case '*':
                case '/':
                case '%':
                    inputOperator(buttonText);
                    break;
                case '.':
                    inputDecimal();
                    break;
                default:
                    // Check if it's a number (0-9)
                    if (/[0-9]/.test(buttonText)) {
                        inputNumber(buttonText);
                    }
                    break;
            }
        });
    });
    
    // Keyboard support
    document.addEventListener('keydown', function(event) {
        const key = event.key;
        
        // Numbers
        if (/[0-9]/.test(key)) {
            inputNumber(key);
        }
        // Decimal point
        else if (key === '.') {
            inputDecimal();
        }
        // Operators
        else if (key === '+' || key === '-' || key === '*' || key === '/') {
            event.preventDefault();
            inputOperator(key);
        }
        // Percentage
        else if (key === '%') {
            event.preventDefault();
            inputOperator('%');
        }
        // Enter or = for equals
        else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            calculate();
            waitingForOperand = true;
            shouldResetDisplay = true;
        }
        // Escape for clear
        else if (key === 'Escape') {
            resetCalculator();
        }
        // Backspace
        else if (key === 'Backspace') {
            event.preventDefault();
            backspace();
        }
    });
    
    // Initialize display
    updateDisplay();
});