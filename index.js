const resultBtn = document.querySelector('.resultBtn');
const clearBtn = document.querySelector('.clearBtn');
const divideBtn = document.querySelector('.divideBtn');
const multiplyBtn = document.querySelector('.multiplyBtn');
const addBtn = document.querySelector('.addBtn');
const subtractBtn = document.querySelector('.subtractBtn');
const buttonsContainer = document.querySelector('.buttons_container');
const inputArea = document.querySelector("input");

let firstOperand = null, secondOperand = null, operator = "", operatorPos = null, clearAfterNewInput = false;

/* Here is the idea for the calculator:
1. When the user clicks an OPERATOR button, take the value that the user has inputted and update operatorPos with the index of where the operator was put
in the input text field and store it into firstOperand. Then convert that value into a number using the "+" operator. Store the operator in the operator variable. 
2. When the user types in the value for the secondOperand and decides to click the resultButton, calculate the result of firstOperand and secondOperand using the operator variable.
2.b If the user types in the value for the secondOperand and decides to click an OPERATOR button, store the recent value into secondOperand and calculate the result. Then,
display the calculated result along iwth the newOperator.
*/ 

buttonsContainer.addEventListener("click", (event) => {
    if(event.target.classList.contains('digitBtn')){
        if(clearAfterNewInput){
            inputArea.value = "";
            clearAfterNewInput = false;
        }
        inputArea.value += event.target.textContent;  
    }
});

function divide(){
    getNumber();
    if (secondOperand) {
        operate();
    }
    clearAfterNewInput = false;
    inputArea.value += "÷";
    operator = "÷";
    operatorPos = inputArea.value.length - 1; 
}

function multiply(){
    getNumber();
    if (secondOperand) {
        operate();
    }
    clearAfterNewInput = false;
    inputArea.value += "*";
    operator = "*";
    operatorPos = inputArea.value.length - 1; 
}

function subtract(){
    getNumber();
    if (secondOperand) {
        operate();
    }
    clearAfterNewInput = false;
    inputArea.value += "-";
    operator = "-";
    operatorPos = inputArea.value.length - 1; 
}

function add(){
    getNumber();
    if (secondOperand) {
        operate();
    }
    clearAfterNewInput = false;
    inputArea.value += "+";
    operator = "+";
    operatorPos = inputArea.value.length - 1; 
}

function operate(clearing = false){
    clearAfterNewInput = clearing;

    if(!secondOperand && operator){
        getNumber();
    }
    
    let result = 0;

    if (!firstOperand && inputArea.value) {
        return;
    } else if (!secondOperand) {
        clear();
        inputArea.value = "malformed expression";
        return;
    }

    if (secondOperand === 0 && operand === "÷") {
        clear();
        inputArea.value = "undefined";
        return;
    }

    switch (operator) {
        case '÷':
        result = (firstOperand/secondOperand).toFixed(2);
        break;
        case '*':
        result = (firstOperand * secondOperand).toFixed(2);
        break;
        case '-':
        result = (firstOperand - secondOperand).toFixed(2);
        break;
        case '+':
        result = (firstOperand + secondOperand);
        break;
    }

    // console.log(firstOperand);
    // console.log(operator)
    // console.log(secondOperand);
    // console.log(result);

    firstOperand = result;
    secondOperand = null;
    inputArea.value = result;
}

function clear(){
    inputArea.value = "";
    firstOperand = null;
    secondOperand = null;
    operator = "";
    operatorPos = null;
    clearAfterNewInput = false;
}

function getNumber(){
    if (firstOperand) {
        secondOperand = +(inputArea.value.slice(operatorPos + 1));
    } else {
        firstOperand = +(inputArea.value);
    } 
}

divideBtn.addEventListener("click", divide);
multiplyBtn.addEventListener("click", multiply);
subtractBtn.addEventListener("click", subtract);
addBtn.addEventListener("click", add);
resultBtn.addEventListener("click", () => operate(true));
clearBtn.addEventListener("click", clear);
