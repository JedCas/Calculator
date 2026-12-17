const clearButton = document.getElementById("clear");
const divideButton = document.getElementById("divide");
const plusButton = document.getElementById("plus");
const minusButton = document.getElementById("minus");
const multiplyButton = document.getElementById("multiply");
const equalsButton = document.getElementById("equals");
const decimalButton = document.getElementById("decimal");
const oneButton = document.getElementById("one");
const twoButton = document.getElementById("two");
const threeButton = document.getElementById("three");
const fourButton = document.getElementById("four");
const fiveButton = document.getElementById("five");
const sixButton = document.getElementById("six");
const sevenButton = document.getElementById("seven");
const eightButton = document.getElementById("eight");
const nineButton = document.getElementById("nine");
const zerobutton = document.getElementById("zero");
let num1;
let num2;
let operator;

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
            divide();
            return;
        case '*':
            multiply();
            return;
        case '-':
            subtract();
            return;
        case '+':
            add();
            return;
        default:
            return;
    }
}

