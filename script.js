
let num1 = null;
let operator = null;
let startNewNum = true;

const display = document.getElementById("display");
const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");

digits.forEach((button) => {
   button.addEventListener("click", () => {
     if (startNewNum || display.textContent === 0){
         display.textContent = button.textContent;
         startNewNum = false;
     } else {
         display.textContent += button.textContent;
     }
   });
});

function calculate(){
    const num2 = Number(display.textContent);
    const result = operate(operator, num1, num2);
    display.textContent = Math.round(result * 1000) / 1000;
}
operators.forEach((button) => {
   if (operator !== 0 && !startNewNum) calculate();
   num1 = Number(display.textContent);
   operator = button.textContent;
   startNewNum = true;
});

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

function operate(operator, a, b){
    switch (operator) {
        case '/':
            divide(a,b);
            return;
        case '*':
            multiply(a,b);
            return;
        case '-':
            subtract(a,b);
            return;
        case '+':
            add(a,b);
            return;
        default:
            return;
    }
}

function appendDisplay(num){
    display.value += num;
}

