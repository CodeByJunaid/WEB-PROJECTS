const upperCaseDOM = document.querySelector('#upperCase');
const lowerCaseDOM = document.querySelector('#lowerCase');
const numbersDOM = document.querySelector('#numbers');
const symbolsDOM = document.querySelector('#symbols');
const passwordRangeDOM = document.querySelector('#passwordRange');
const genratePasswordDom = document.querySelector('#genratePassword');
const genratedPasswordDOM = document.querySelector('#genratedPassword');

let includeUpperCase = upperCaseDOM.checked;
let includeLowerCase = lowerCaseDOM.checked;
let includeNumbers = numbersDOM.checked;
let includeSymbols = symbolsDOM.checked;
let passwordRange = (Number(passwordRangeDOM.value));

upperCaseDOM.addEventListener('change', () => {
    includeUpperCase = upperCaseDOM.checked;
})
lowerCaseDOM.addEventListener('change', () => {
    includeLowerCase = lowerCaseDOM.checked;
})
numbersDOM.addEventListener('change', () => {
    includeNumbers = numbersDOM.checked;
})
symbolsDOM.addEventListener('change', () => {
    includeSymbols = symbolsDOM.checked;
})
passwordRangeDOM.addEventListener('change', () => {
    passwordRange = (Number(passwordRangeDOM.value));    
})

// ------------------------------------------------------------------------------------------------
function genratePassword(passwordRange,includeUpperCase,includeLowerCase,includeNumbers,includeSymbols) {

    const upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "~!@#$%^&*()_+}{|";

    let allowedChars = "";
    let password = "";

    allowedChars += includeUpperCase ? upperCaseLetters : "";
    allowedChars += includeLowerCase ? lowerCaseLetters : "";
    allowedChars += includeNumbers ? numbers : "";
    allowedChars += includeSymbols ? symbols : "";

    if (allowedChars.length === 0) {
        genratedPasswordDOM.textContent = "Please select at least one option!";
        return;
    }

    for (let index = 0; index < passwordRange; index++) {
        const randomIndex = Math.floor(Math.random()* allowedChars.length)
        password += allowedChars[randomIndex]; 
    }

    genratedPasswordDOM.textContent = password;
    return password;
}

genratePasswordDom.addEventListener('click',()=>{
    genratePassword(passwordRange,includeUpperCase,includeLowerCase,includeNumbers,includeSymbols);
});