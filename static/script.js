class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    async compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        try {
            const response = await fetch('/api/calculate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    operation: this.operation,
                    num1: prev,
                    num2: current
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                alert(errorData.detail || 'Calculation failed');
                return;
            }

            const data = await response.json();
            this.currentOperand = data.result;
            this.operation = undefined;
            this.previousOperand = '';
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred during calculation');
        }
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandTextElement.innerText =
            this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            const operationSymbols = {
                'add': '+',
                'subtract': '-',
                'multiply': '×',
                'divide': '÷'
            };
            this.previousOperandTextElement.innerText =
                `${this.getDisplayNumber(this.previousOperand)} ${operationSymbols[this.operation] || ''}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}

const previousOperandTextElement = document.getElementById('previous-operand');
const currentOperandTextElement = document.getElementById('current-operand');

const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);

function appendNumber(number) {
    calculator.appendNumber(number);
    calculator.updateDisplay();
}

function chooseOperation(operation) {
    calculator.chooseOperation(operation);
    calculator.updateDisplay();
}

function compute() {
    calculator.compute().then(() => calculator.updateDisplay());
}

function clearDisplay() {
    calculator.clear();
    calculator.updateDisplay();
}

function deleteNumber() {
    calculator.delete();
    calculator.updateDisplay();
}

document.addEventListener('keydown', function(event) {
    if (event.key >= 0 && event.key <= 9) {
        appendNumber(event.key);
    }
    if (event.key === '.') {
        appendNumber(event.key);
    }
    if (event.key === '=' || event.key === 'Enter') {
        compute();
    }
    if (event.key === 'Backspace') {
        deleteNumber();
    }
    if (event.key === 'Escape') {
        clearDisplay();
    }
    if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
        let operation = event.key;
        if (operation === '+') operation = 'add';
        if (operation === '-') operation = 'subtract';
        if (operation === '*') operation = 'multiply';
        if (operation === '/') operation = 'divide';
        chooseOperation(operation);
    }
});

// Voice Command Logic
const micBtn = document.getElementById('mic-btn');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';

    micBtn.addEventListener('click', () => {
        if (micBtn.classList.contains('active')) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    recognition.onstart = () => {
        micBtn.classList.add('active');
    };

    recognition.onend = () => {
        micBtn.classList.remove('active');
    };

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        console.log('Voice command:', transcript);
        processVoiceCommand(transcript);
    };
} else {
    micBtn.style.display = 'none';
    console.log('Web Speech API not supported');
}

function processVoiceCommand(command) {
    // Remove non-alphanumeric characters except spaces and dots
    command = command.replace(/[^a-z0-9 .]/g, '');

    // Map words to numbers/operators
    const numberMap = {
        'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4',
        'five': '5', 'six': '6', 'seven': '7', 'eight': '8', 'nine': '9',
        'point': '.', 'dot': '.'
    };

    const operatorMap = {
        'plus': 'add', 'add': 'add',
        'minus': 'subtract', 'subtract': 'subtract',
        'multiply': 'multiply', 'times': 'multiply', 'x': 'multiply',
        'divide': 'divide', 'divided': 'divide', 'by': 'divide'
    };

    if (command.includes('clear') || command.includes('reset')) {
        clearDisplay();
        return;
    }

    if (command.includes('delete') || command.includes('backspace')) {
        deleteNumber();
        return;
    }

    if (command.includes('equals') || command.includes('calculate') || command.includes('compute') || command.includes('result')) {
        compute();
        return;
    }

    // Split command into parts
    const parts = command.split(' ');

    for (let part of parts) {
        // Check for numbers
        if (!isNaN(part)) {
            appendNumber(part);
        } else if (numberMap[part]) {
            appendNumber(numberMap[part]);
        }
        // Check for operators
        else if (operatorMap[part]) {
            chooseOperation(operatorMap[part]);
        }
    }
    
    // Auto-compute if the command sounds like a full equation (e.g., "5 plus 3")
    // This is a simple heuristic; for more complex chaining, we might need better logic.
    // For now, let's rely on explicit "equals" or just inputting.
}
