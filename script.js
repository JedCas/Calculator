
let num1 = null;
let operator = null;
let startNewNum = true;
let decimalClicked = false;

const display = document.getElementById("display");
const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");
const clear = document.getElementById("clear");
const equalsButton = document.getElementById("equals");
const deleteButton = document.getElementById("del");
const decimalButton = document.getElementById("decimal");

digits.forEach((button) => {
   button.addEventListener("click", () => {
     if (startNewNum || display.textContent === "0"){
         display.textContent = button.textContent;
         startNewNum = false;
     } else {
         display.textContent += button.textContent;
     }
   });
});

operators.forEach((button) => {
    button.addEventListener("click", () => {
        if (operator !== null && !startNewNum) calculate();
        num1 = Number(display.textContent);
        operator = button.textContent;
        startNewNum = true;
        display.textContent = "0";
    });
});

equalsButton.addEventListener("click", () => {
    if (operator === null || startNewNum) return;
    calculate();
    operator = null;
    startNewNum = true;
});

clear.addEventListener("click", () => {
    display.textContent = "0";
    num1 = null;
    operator = null;
    startNewNum = true;
});

deleteButton.addEventListener("click", () => {
    display.textContent = display.textContent.slice(0,-1);
});

decimalButton.addEventListener("click", () => {
    if (decimalClicked) return;
    display.textContent += ".";
    decimalClicked = true;
});

function calculate() {
    const num2 = Number(display.textContent);
    const result = operate(operator, num1, num2);
    if (result === null){
        display.textContent = "HEY! No dividing through zero."
    }else {
        display.textContent = String(Math.round(result * 1000) / 1000);
    }
}

function operate(operator, a, b){
    switch (operator) {
        case '/':
            if (b===0){
                return null;
            }
            return divide(a,b);
        case '*':
            return multiply(a,b);
        case '-':
            return subtract(a,b);
        case '+':
            return add(a,b);
        default:
            return;
    }
}

function add(a,b){
    return a+b;
}

function subtract(a,b){
    return a-b;
}

function multiply(a,b){
    return a*b;
}

function divide(a,b){
    return a/b;
}
