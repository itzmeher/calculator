const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".numbers");
buttons.forEach(button => {
    button.addEventListener("click",()=>{
        inputNumber(button.textContent);
    });
});

let operator="";
let firstNumber="";
let secondNumber=""; 
let shouldResetDisplay=false;
function handleOperator(value){
    if (operator !== "" && shouldResetDisplay) {
    operator = value;
    return;
    }
    if(operator!==""){
            firstNumber= operate(Number(firstNumber),operator,Number(display.textContent));
        }else{
            firstNumber=display.textContent;
        }
        operator = value;
        display.textContent="0";

}
const operatorButtons = document.querySelectorAll(".operator");
operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        handleOperator(button.textContent);
        shouldResetDisplay=true;

    });

});
const Equalbutton = document.querySelector(".equals");
Equalbutton.addEventListener("click", () => {
    if (operator === "") return ;
    shouldResetDisplay=true;
    secondNumber= display.textContent;
    let num1= Number(firstNumber);
    let num2 = Number(secondNumber);
    let result = operate(num1, operator, num2);
    if(typeof result===Number){
        display.textContent = result.toFixed(4)
    }else{
      display.textContent = result;
    }
    firstNumber=result;
    operator="";
    console.log(num1, operator, num2);
});
const Clearbutton = document.querySelector(".clear");
    Clearbutton.addEventListener("click",()=>{
        display.textContent="0";
        firstNumber="";
        secondNumber="";
        operator ="";
    });
const back = document.querySelector(".backspace");
     back.addEventListener("click",()=>{
        console.log("Backspace clicked!");
        if (display.textContent.length === 1 || display.textContent === "0") {
              display.textContent = "0";
        } else {
            display.textContent = display.textContent.slice(0, -1);
         }
     });
function operate(num1,operator,num2){
  switch (operator) {
    case "+":
        return num1+num2;

    case "-":
        return num1-num2;
        

    case "*":
        return num1*num2;
        

    case "/":
        if(num2==0){
            return "cannot divide by zero";
        }else{
          return num1/num2;
        }
  }
}
function inputNumber(value) {

    if (shouldResetDisplay) {
        display.textContent = "0";
        shouldResetDisplay = false;
    }

    if (value === ".") {
        if (display.textContent.includes(".")) {
            return;
        }
        display.textContent += ".";

    } else if (display.textContent === "0") {
        display.textContent = value;

    }else if(display.textContent==="-0"){
        display.textContent ="-"+display.textContent.slice(2)+value;
    } else {
        display.textContent += value;
    }
}
document.addEventListener("keydown", (event) => {
    if("0123456789.".includes(event.key)){
        inputNumber(event.key);
    }else if ("+-*/".includes(event.key)) {
        if(event.key==="/"){
         event.preventDefault();
        }
        handleOperator(event.key);
        shouldResetDisplay = true;
    }else if (event.key === "Enter") {
        event.preventDefault();
        Equalbutton.click();

    } else if (event.key === "Backspace") {
        event.preventDefault();
        back.click();

    } else if (event.key === "Escape") {
        Clearbutton.click();
    } else if(event.key=="N"||event.key=="n"){
        event.preventDefault();
        Signbutton.click();
    }
});
const Signbutton = document.querySelector("#sign");

Signbutton.addEventListener("click", () => {
    if(display.textContent ==="0"&& shouldResetDisplay===false){
        return;
    }
    if (display.textContent === "0"&& shouldResetDisplay === true){
        display.textContent ="-0";
        shouldResetDisplay=false;
        return;
    } 
    if(display.textContent.startsWith("-") && display.textContent!=0) {
        display.textContent = display.textContent.slice(1);
    } else {
        display.textContent = "-" + display.textContent;
    }


});
