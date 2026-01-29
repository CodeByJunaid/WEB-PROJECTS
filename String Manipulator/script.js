const input = document.querySelector("#fullName");
const output1 = document.querySelector("#firstName");
const output2 = document.querySelector("#lastName");
const output3 = document.querySelector("#length");
const output4 = document.querySelector("#uppercase");
const output5 = document.querySelector("#lowercase");
const submit = document.querySelector("#submitbtn");
let fullName;
let firstName;
let lastName;
let length;
let uppercase;
let lowercase;



submit.addEventListener('click', ()=>{
    fullName = input.value;
    console.log(fullName);
    firstName = fullName.slice(0, fullName.indexOf(" "));
    lastName = fullName.slice(fullName.indexOf(" ")+1);
    length = (firstName+lastName).length;
    uppercase = fullName.toUpperCase();
    lowercase = fullName.toLowerCase();
    output1.textContent=firstName;
    output2.textContent=lastName;
    output3.textContent=length;
    output4.textContent=uppercase;
    output5.textContent=lowercase;

});