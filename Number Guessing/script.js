const domNumberInput= document.querySelector("#numberInput");
const domRemarks= document.querySelector(".remarks");

let min = 1;
let max = 100;
let randomNumber;
function resetGame() {
    randomNumber = Math.floor(Math.random()*(max - min + 1) + min);
}
resetGame();
console.log(randomNumber);
domNumberInput.addEventListener('change',()=>{

    let NumberInput = Number(domNumberInput.value);
    let remarks;
    
    if (NumberInput===randomNumber) {
            domNumberInput.value="";
            remarks = `Number was ${randomNumber} 😁 You Got It Right! Lets play again`;
            domRemarks.innerHTML = remarks;
            resetGame();
    } else {
        if(NumberInput>randomNumber && NumberInput!==undefined){
            remarks = "TOO HIGH! TRY AGAIN 😬";
            domRemarks.innerHTML = remarks;
        }else if (NumberInput<randomNumber && NumberInput!==undefined){
            remarks = "TOO LOW! TRY AGAIN 😬";
            domRemarks.innerHTML = remarks;
        } else {
            remarks = "INCORRECT INPUT! TRY AGAIN 😬";
            domRemarks.innerHTML = remarks;
        }
    }
    console.log(randomNumber);
})