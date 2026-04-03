// DOM Elements
const counterDisplay = document.getElementById('counterDisplay');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');

// Counter state
let count = 0;

// Update the display with current count
function updateDisplay() {
    counterDisplay.textContent = count;
    
    // Disable decrement button when count is 0
    decrementBtn.disabled = count === 0;
}

// Increment function
function increment() {
    count++;
    updateDisplay();
}

// Decrement function - prevents going below zero
function decrement() {
    if (count > 0) {
        count--;
        updateDisplay();
    }
}

// Reset function
function reset() {
    count = 0;
    updateDisplay();
}

// Event Listeners
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);

// Initialize display
updateDisplay();
