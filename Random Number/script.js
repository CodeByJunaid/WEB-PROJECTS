const frominput = document.querySelector("#from");
const toinput = document.querySelector("#to");
const result = document.querySelector("#result");
const genrate = document.querySelector("#genrate");
let random;
let from;
let to;
// genrate.addEventListener('click', ()=>{
//     random = Math.trunc(Math.random()*6+1);
//     result.textContent=random;
// })

genrate.addEventListener('click', ()=>{
    from = Number(frominput.value);
    to = Number(toinput.value);
    if (from == 0 && to == 0) {
        from = 0;
        to = 100;
    };
    random = Math.ceil(Math.random()*(to - from))+ from;
    result.textContent=random;
})


