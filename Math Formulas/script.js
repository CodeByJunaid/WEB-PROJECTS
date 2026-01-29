    const dropdown = document.querySelector('#dropdown');
    const result = document.querySelector('#result');
    const calculate = document.querySelector('#calculate');
    const inputA = document.querySelector('#inputA');
    const inputB = document.querySelector('#inputB');
    let operation;
    let x;
    let y;
    let output;
    // ------------------------------------------------------------math object
    // ------------------------------------------------------------calculate btn
    calculate.addEventListener('click', ()=>{
        operation = dropdown.value;
        console.log(operation);
        x = inputA.value;
        y = inputB.value;
        
// ------------------------------------------------------------ setting operation according to slected operation
    if(operation == "round"){
        output = Math.round(x)
    }    
    else if(operation == "floor"){
        output = Math.floor(x)
    }    
    else if(operation == "ceil") {
        output = Math.ceil(x)
    }   
    else if(operation == "trunc"){
        output = Math.trunc(x)
    }    
    else if(operation == "pow")  {
        output = Math.pow(x,y)
    }  
    else if(operation == "sqrt") {
        output = Math.sqrt(x)
    }   
    else if(operation == "log")  {
        output = Math.log(x)
    }  
    else if(operation == "sin")  {
        output = Math.sin(x)
    }  
    else if(operation == "cos")  {
        output = Math.cos(x) 
    }  
    else if(operation == "tan")  {
        output = Math.tan(x)
    }  
    else if(operation == "abs")  {
        output = Math.abs(x)
    }  
    else if(operation == "sign") {
        output = Math.sign(x)
    }   
    else if(operation == "min")  {
        output = Math.min(x,y)
    }  
    else if(operation == "max")  {
        output = Math.max(x,y)
    }
    else{
        console.log("Something Went Wrong!!");
    }
    result.innerHTML=output;

    
})