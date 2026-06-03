function TipCalculator(total, percentages){

    let result = [];

    for(let i = 0; i < percentages.length; i++){

        let tip = total * (percentages[i] / 100);

        result.push(tip);
    }

    return result;
}

console.log(TipCalculator(1000, [5,10,15]));