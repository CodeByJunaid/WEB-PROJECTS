const temperatureInput= document.querySelector("#temperatureInput");
const temperatureOutput= document.querySelector("#temperatureOutput");
const unitOutput= document.querySelector("#outputUnit");
const unitFrom= document.querySelector("#unitFrom");
const unitTo= document.querySelector("#unitTo");
const convert= document.querySelector("#convert");

let input;
let from;
let to;
let answer;
let outputUnit;

function calculateTemp(p) {
    from = unitFrom.value;
    to = unitTo.value;

    if (from === "Fahrenheit" && to === "Celsius") {
        answer = (p - 32) * 5/9;
        unitOutput.textContent="℃";

    } else if (from === "Fahrenheit" && to === "Kelvin") {
        answer = ((p - 32) * (5/9) )+ 273.15
        unitOutput.textContent="K";

    } else if (from === "Celsius" && to === "Fahrenheit") {
        answer = (p * (9/5)) + 32;
        unitOutput.textContent="℉";

    } else if (from === "Celsius" && to === "Kelvin") {
        answer = (p + 273.15);
        unitOutput.textContent="K";

    } else if (from === "Kelvin" && to === "Celsius") {
        answer = (p - 273.15) ;
        unitOutput.textContent="℃";

    } else if (from === "Kelvin" && to === "Fahrenheit") {
        answer = ((p - 273.15) * (9/5)) + 32;
        unitOutput.textContent="℉";
    }
    temperatureOutput.textContent=parseFloat((answer.toFixed(4)));
}

unitFrom.addEventListener('change', ()=>{
    if (unitFrom.value === "Fahrenheit") {
        unitTo.innerHTML = `<option value="Celsius">Celsius</option>
                            <option value="Kelvin">Kelvin</option>`
    } else if (unitFrom.value === "Celsius") {
        unitTo.innerHTML = `<option value="Fahrenheit">Fahrenheit</option>
                            <option value="Kelvin">Kelvin</option>`
    } else if (unitFrom.value === "Kelvin") {
        unitTo.innerHTML = `<option value="Fahrenheit">Fahrenheit</option>
                            <option value="Celsius">Celsius</option>`
    }

})

convert.addEventListener('click', ()=>{
    if(temperatureInput.value != ""){
        input = Number(temperatureInput.value);
        calculateTemp(input);
    }

})