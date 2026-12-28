const expressionBox = document.querySelector('.phep-tinh');
const resultBox = document.querySelector('.ket-qua');
let expression = '';

// Tự phân tích biểu thức, không dùng eval()
function calculate(input) {
  const tokens = input.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
    .match(/\d*\.?\d+\.?|[-+*/%()]/g) || [];
  let position = 0;

  function parseFactor() {
    const token = tokens[position++];
    if (token === '-') return -parseFactor();
    if (token === '(') {
      const value = parseSum();
      if (tokens[position++] !== ')') throw new Error('Thiếu dấu )');
      return value;
    }
    const number = Number(token);
    if (Number.isNaN(number)) throw new Error('Sai biểu thức');
    return number;
  }

  function parseProduct() {
    let value = parseFactor();
    while (['*', '/', '%'].includes(tokens[position])) {
      const operator = tokens[position++];
      const next = parseFactor();
      if (operator === '*') value *= next;
      else if (operator === '/') value /= next;
      else value %= next;
    }
    return value;
  }

  function parseSum() {
    let value = parseProduct();
    while (tokens[position] === '+' || tokens[position] === '-') {
      const operator = tokens[position++];
      const next = parseProduct();
      value = operator === '+' ? value + next : value - next;
    }
    return value;
  }

  const result = parseSum();
  if (position !== tokens.length || !Number.isFinite(result)) throw new Error('Lỗi');
  return Math.round(result * 1e10) / 1e10;
}

function nextBracket() {
  const open = expression.split('(').length - expression.split(')').length;
  return open > 0 && /[\d.)]$/.test(expression) ? ')' : '(';
}

function press(key) {
  if (key === 'C') {
    expression = '';
    resultBox.textContent = '0';
  } else if (key === '=') {
    try {
      resultBox.textContent = calculate(expression);
    } catch (error) {
      resultBox.textContent = 'Lỗi';
    }
  } else {
    expression += key === '( )' ? nextBracket() : key;
  }
  expressionBox.textContent = expression;
}

document.querySelector('.luoi-phim').addEventListener('click', function (event) {
  if (event.target.tagName === 'BUTTON') press(event.target.textContent);
});

document.addEventListener('keydown', function (event) {
  const map = { '*': '×', '/': '÷', '-': '−', Enter: '=', Escape: 'C' };
  const key = map[event.key] || event.key;
  if (/^[\d.+%×÷−=C]$/.test(key)) {
    event.preventDefault();
    press(key);
  } else if (key === '(' || key === ')') {
    expression += key;
    expressionBox.textContent = expression;
  }
});
