let currentNumber = 0;
function display() {
    document.getElementById('currentNumber').innerText=currentNumber;
} 
document.getElementById('next').addEventListener('click',()=>{currentNumber=currentNumber+1;
    display();
});
document.getElementById('previous').addEventListener('click',()=>{currentNumber=currentNumber-1;
    display();
});
document.getElementById('reset').addEventListener('click', ()=>{currentNumber=0;
    display();
});

