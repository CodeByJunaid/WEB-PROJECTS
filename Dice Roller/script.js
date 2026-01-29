function rollDice(){
    const numebrOfDices = document.querySelector("#diceNumbers").value;
    const dicesResult = document.querySelector("#dicesResult");
    const diceImages = document.querySelector("#diceImages");
    const values = [];
    const images = [];
    for (let i = 1; i <= numebrOfDices; i++) {
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img width="30px" src="Dice Imges/${value}.png" alt="Dice ${value}">`);
    }
    dicesResult.textContent = `Dice: ${values}`;
diceImages.innerHTML = images.join(' ')
}