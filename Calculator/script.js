// ----------------------------------------------------------------------------------output
const expressionDisplay = document.querySelector("#expressionDisplay");
const resultDisplay = document.querySelector("#resultDisplay");
// ----------------------------------------------------------------------------------input
const box1 = document.querySelector("#box1");
const box2 = document.querySelector("#box2");
const box3 = document.querySelector("#box3");
const box4 = document.querySelector("#box4");
const box5 = document.querySelector("#box5");
const box6 = document.querySelector("#box6");
const box7 = document.querySelector("#box7");
const box8 = document.querySelector("#box8");
const box9 = document.querySelector("#box9");
const box0 = document.querySelector("#box0");
const boxDot = document.querySelector("#boxDot");
const boxPlus = document.querySelector("#boxPlus");
const boxMinus = document.querySelector("#boxMinus");
const boxDivide = document.querySelector("#boxDivide");
const boxModulas = document.querySelector("#boxModulas");
const boxX = document.querySelector("#boxX");
const boxC = document.querySelector("#boxC");
const boxBACK = document.querySelector("#boxBACK");
const boxEqual = document.querySelector("#boxEqual");
// ----------------------------------------------------------------------run time inputs
let currentInput ="";
let currentDisplayingInput ="";
let previousInput ="";
let currentOperation="";
let result;
// -----------------------------------------1 to 9 0 .
box1.addEventListener("click",()=>{
    currentInput+="1";
    currentDisplayingInput+="1"
    expressionDisplay.textContent=currentDisplayingInput;
})
box2.addEventListener("click",()=>{
    currentInput+="2";
    currentDisplayingInput+="2"
    expressionDisplay.textContent=currentDisplayingInput;
})
box3.addEventListener("click",()=>{
    currentInput+="3";
    currentDisplayingInput+="3"
    expressionDisplay.textContent=currentDisplayingInput;
})
box4.addEventListener("click",()=>{
    currentInput+="4";
    currentDisplayingInput+="4"

    expressionDisplay.textContent=currentDisplayingInput;
})
box5.addEventListener("click",()=>{
    currentInput+="5";
    currentDisplayingInput+="5"
    expressionDisplay.textContent=currentDisplayingInput;
})
box6.addEventListener("click",()=>{
    currentInput+="6";
    currentDisplayingInput+="6"
    expressionDisplay.textContent=currentDisplayingInput;
})
box7.addEventListener("click",()=>{
    currentInput+="7";
    currentDisplayingInput+="7"
    expressionDisplay.textContent=currentDisplayingInput;
})
box8.addEventListener("click",()=>{
    currentInput+="8";
    currentDisplayingInput+="8"
    expressionDisplay.textContent=currentDisplayingInput;
})
box9.addEventListener("click",()=>{
    currentInput+="9";
    currentDisplayingInput+="9"
    expressionDisplay.textContent=currentDisplayingInput;
})
box0.addEventListener("click",()=>{
    currentInput+="0";
    currentDisplayingInput+="0"
    expressionDisplay.textContent=currentDisplayingInput;
})
boxDot.addEventListener("click",()=>{
    if (!currentInput.includes(".")){
        currentInput+="."
        currentDisplayingInput+="."
        expressionDisplay.textContent=currentInput;
    }
})
// --------------------------------------------mathematical operations
boxPlus.addEventListener("click",()=>{
    if (!(currentDisplayingInput.charAt(currentDisplayingInput.length-1) =="+")){
        previousInput = currentInput;
        currentInput="";
        currentDisplayingInput+="+";
        currentOperation="+";   
        expressionDisplay.textContent=currentDisplayingInput;
    }
})

boxMinus.addEventListener("click",()=>{
    if (!(currentDisplayingInput.charAt(currentDisplayingInput.length-1) =="-")){
        previousInput = currentInput;
        currentInput="";
        currentDisplayingInput+="-";
        currentOperation="-";   
        expressionDisplay.textContent=currentDisplayingInput;
    }
})
boxDivide.addEventListener("click",()=>{
    if (!(currentDisplayingInput.charAt(currentDisplayingInput.length-1) =="X")){
        previousInput = currentInput;
        currentInput="";
        currentDisplayingInput+='\u00F7';
        currentOperation="/";   
        expressionDisplay.textContent=currentDisplayingInput;
    }
})
boxX.addEventListener("click",()=>{
    if (!(currentDisplayingInput.charAt(currentDisplayingInput.length-1) =="X")){
        previousInput = currentInput;
        currentInput="";
        currentDisplayingInput+="X";
        currentOperation="X";   
        expressionDisplay.textContent=currentDisplayingInput;
    }
})
boxModulas.addEventListener("click",()=>{
    if (!(currentDisplayingInput.charAt(currentDisplayingInput.length-1) =="%")){
        previousInput = currentInput;
        currentInput="";
        currentDisplayingInput+="%";
        currentOperation="%";   
        expressionDisplay.textContent=currentDisplayingInput;
    }
})
// --------------------------------------------display operations cancle back equal
boxC.addEventListener("click",()=>{
    currentInput="";
    currentDisplayingInput="";
    currentOperation=0;
    expressionDisplay.textContent="";
    resultDisplay.textContent="";
})
boxBACK.addEventListener("click",()=>{
    currentInput=currentInput.slice(0,((currentInput.length)-1))
    currentDisplayingInput=currentDisplayingInput.slice(0,((currentInput.length)-1))
    expressionDisplay.textContent=currentDisplayingInput;

})
boxEqual.addEventListener("click",()=>{

    result=calculte(previousInput,currentOperation,currentInput);   
    resultDisplay.textContent= result;                              
    currentInput=(result.toString()); 
    currentOperation=null;
    expressionDisplay.textContent=currentDisplayingInput;


})

function calculte(num1, operator, num2) {
    let answer
    if (operator=="+") {
        answer=Number(num1)+Number(num2);
    } else  if(operator=="-"){
        answer=Number(num1)-Number(num2);
    } else  if(operator=="X"){
        answer=Number(num1)*Number(num2);
    } else  if(operator=="/"){
        answer=Number(num1)/Number(num2);
    } else  if(operator=="%"){
        answer=Number(num1)%Number(num2);
    }  else{
        answer= currentInput;
        
    }
    return answer;
}
