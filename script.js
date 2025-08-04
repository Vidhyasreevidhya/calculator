let expressionDisplay = document.getElementById("expression");
let resultDisplay = document.getElementById("result");

function appendNumber(num) {
  if (expressionDisplay.textContent === "0") {
    expressionDisplay.textContent = num;
  } else {
    expressionDisplay.textContent += num;
  }
}

function appendOperator(op) {
  const lastChar = expressionDisplay.textContent.slice(-1);
  if ("+-*/%".includes(lastChar)) {
    expressionDisplay.textContent = expressionDisplay.textContent.slice(0, -1) + op;
  } else {
    expressionDisplay.textContent += op;
  }
}

function clearDisplay() {
  expressionDisplay.textContent = "0";
  resultDisplay.textContent = "0";
}

function deleteLast() {
  let expr = expressionDisplay.textContent;
  if (expr.length <= 1) {
    expressionDisplay.textContent = "0";
  } else {
    expressionDisplay.textContent = expr.slice(0, -1);
  }
}

function calculate() {
  try {
    let result = eval(expressionDisplay.textContent.replace(/÷/g, '/').replace(/×/g, '*'));
    resultDisplay.textContent = result;
  } catch {
    resultDisplay.textContent = "Error";
  }
}

