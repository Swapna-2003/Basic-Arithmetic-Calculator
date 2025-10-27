// const previousEl = document.getElementById('previous');
// const currentEl = document.getElementById('current');
// let current = '';
// let previous = '';
// let operation = undefined;

// function updateDisplay() {
//   currentEl.textContent = current || '0';
//   previousEl.textContent = previous ? `${previous} ${getSymbol(operation)}` : '';
// }

// function appendNumber(number) {
//  if (resetNext){
// if (key.id === 'back'){
// backspace();
// updateDisplay();
// return;
// }
// if (key.id === 'percent'){
// percent();
// updateDisplay();
// return;
// }
// if (key.id === 'equals'){
// compute();
// updateDisplay();
// return;
// }
// };
// };


// // Keyboard support
// window.addEventListener('keydown', (e) => {
// if ((e.key >= '0' && e.key <= '9') || e.key === '.'){
// appendNumber(e.key);
// updateDisplay();
// return;
// }
// if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/'){
// chooseOperation(e.key);
// updateDisplay();
// return;
// }
// if (e.key === 'Enter' || e.key === '='){
// compute();
// updateDisplay();
// return;
// }
// if (e.key === 'Backspace'){
// backspace();
// updateDisplay();
// return;
// }
// if (e.key === 'Escape'){
// clearAll();
// updateDisplay();
// return;
// }
// });


// // initialize
// updateDisplay();
const previousEl = document.getElementById('previous');
const currentEl = document.getElementById('current');
let current = '';
let previous = '';
let operation = undefined;

function updateDisplay() {
  currentEl.textContent = current || '0';
  previousEl.textContent = previous ? `${previous} ${getSymbol(operation)}` : '';
}

function appendNumber(number) {
  if (number === '.' && current.includes('.')) return;
  current = current.toString() + number.toString();
  updateDisplay();
}

function chooseOperation(op) {
  if (current === '') return;
  if (previous !== '') {
    compute();
  }
  operation = op;
  previous = current;
  current = '';
  updateDisplay();
}

function compute() {
  let result;
  const prev = parseFloat(previous);
  const curr = parseFloat(current);
  if (isNaN(prev) || isNaN(curr)) return;

  switch (operation) {
    case 'add':
      result = prev + curr;
      break;
    case 'subtract':
      result = prev - curr;
      break;
    case 'multiply':
      result = prev * curr;
      break;
    case 'divide':
      result = curr === 0 ? 'Error' : prev / curr;
      break;
    default:
      return;
  }

  current = result.toString();
  operation = undefined;
  previous = '';
  updateDisplay();
}

function clearAll() {
  current = '';
  previous = '';
  operation = undefined;
  updateDisplay();
}

function backspace() {
  current = current.toString().slice(0, -1);
  updateDisplay();
}

function percent() {
  if (current !== '') {
    current = (parseFloat(current) / 100).toString();
    updateDisplay();
  }
}

function getSymbol(op) {
  switch (op) {
    case 'add': return '+';
    case 'subtract': return '−';
    case 'multiply': return '×';
    case 'divide': return '÷';
    default: return '';
  }
}

// Event listeners for button clicks
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', () => {
    const num = btn.dataset.num;
    const op = btn.dataset.op;

    if (num !== undefined) appendNumber(num);
    if (op !== undefined) chooseOperation(op);

    if (btn.id === 'clear') clearAll();
    if (btn.id === 'back') backspace();
    if (btn.id === 'percent') percent();
    if (btn.id === 'equals') compute();
  });
});

// Initialize display
updateDisplay();
