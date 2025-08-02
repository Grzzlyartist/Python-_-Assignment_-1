document.addEventListener('DOMContentLoaded', function() {
    // Calculator elements
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const operationSelect = document.getElementById('operation');
    const calculateBtn = document.getElementById('calculate');
    const resetBtn = document.getElementById('reset');
    const display = document.getElementById('display');
    const resultContainer = document.getElementById('resultContainer');
    const resultElement = document.getElementById('result');
    const errorElement = document.getElementById('error');
    
    // Feedback form elements
    const feedbackForm = document.getElementById('feedbackForm');
    
    // Update display as user types
    [num1Input, num2Input].forEach(input => {
        input.addEventListener('input', updateDisplay);
    });
    
    operationSelect.addEventListener('change', updateDisplay);
    
    // Calculate button event
    calculateBtn.addEventListener('click', calculate);
    
    // Reset button event
    resetBtn.addEventListener('click', resetCalculator);
    
    // Feedback form submission
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        const rating = document.querySelector('input[name="rating"]:checked').value;
        
        // In a real app, you would send this data to a server
        // Here we'll just show a confirmation message
        alert(`Thank you for your feedback, ${name || 'valued user'}! We appreciate your ${rating} star rating.`);
        
        // Reset the form
        feedbackForm.reset();
        
        // Reset rating to default
        document.getElementById('star3').checked = true;
    });
    
    // Function to update the display
    function updateDisplay() {
        const num1 = num1Input.value || '0';
        const num2 = num2Input.value || '0';
        const operation = operationSelect.value;
        
        let operatorSymbol;
        switch(operation) {
            case 'add': operatorSymbol = '+'; break;
            case 'subtract': operatorSymbol = '-'; break;
            case 'multiply': operatorSymbol = '×'; break;
            case 'divide': operatorSymbol = '÷'; break;
            default: operatorSymbol = '+';
        }
        
        display.textContent = `${num1} ${operatorSymbol} ${num2}`;
        errorElement.classList.remove('active');
    }
    
    // Function to perform calculation
    function calculate() {
        const num1 = parseFloat(num1Input.value);
        const num2 = parseFloat(num2Input.value);
        const operation = operationSelect.value;
        
        // Input validation
        if (isNaN(num1) || isNaN(num2)) {
            showError("Please enter valid numbers in both fields");
            return;
        }
        
        if (operation === 'divide' && num2 === 0) {
            showError("Division by zero is mathematically undefined");
            return;
        }
        
        let result;
        let operationSymbol;
        
        switch(operation) {
            case 'add':
                result = num1 + num2;
                operationSymbol = '+';
                break;
            case 'subtract':
                result = num1 - num2;
                operationSymbol = '-';
                break;
            case 'multiply':
                result = num1 * num2;
                operationSymbol = '×';
                break;
            case 'divide':
                result = num1 / num2;
                operationSymbol = '÷';
                break;
            default:
                result = num1 + num2;
                operationSymbol = '+';
        }
        
        // Format the result to remove unnecessary decimal places
        result = parseFloat(result.toFixed(10));
        
        // Update result display
        resultElement.textContent = result;
        resultContainer.classList.add('active');
        
        // Update main display to show the full equation
        display.textContent = `${num1} ${operationSymbol} ${num2} = ${result}`;
    }
    
    // Function to show error message
    function showError(message) {
        errorElement.textContent = message;
        errorElement.classList.add('active');
        resultContainer.classList.remove('active');
        
        // Add animation for error
        errorElement.style.animation = 'pulse 0.5s';
        setTimeout(() => {
            errorElement.style.animation = '';
        }, 500);
    }
    
    // Function to reset the calculator
    function resetCalculator() {
        num1Input.value = '';
        num2Input.value = '';
        operationSelect.value = 'add';
        display.textContent = '0';
        resultContainer.classList.remove('active');
        errorElement.classList.remove('active');
    }
});