

function Roll(){
    const diceImg = document.getElementById("diceImg");
    const result = document.getElementById("result");

    let randomNum = Math.floor(Math.random() * 6 + 1);
    result.textContent = `you Diced ${randomNum}`;
    diceImg.innerHTML = `<img src="images/${randomNum}.png" alt="Dice face ${randomNum}" > ` 
}