const prompt = require("prompt-sync")();

let NoofDice = Number(
    prompt("Enter No of Dices: ")
);

let NoofSides = Number(
    prompt("Enter No of Sides: ")
);

let Total = [];

let sum = 0;

console.log("NoofDice:", NoofDice);

console.log("NoofSides:", NoofSides);

// Roll dice
for(let i = 1; i <= NoofDice; i++){

    let roll =
        Math.floor(Math.random() * NoofSides) + 1;

    Total.push(roll);

    sum += roll;
}

console.log("Dice Rolls:", Total);

console.log(" Sum:", sum);