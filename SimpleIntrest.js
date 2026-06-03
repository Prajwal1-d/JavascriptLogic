function SimpleIntrest(Principal,Rate,Years){
    // Type validation
    if (
        typeof Principal !== "number" ||
        typeof Rate !== "number" ||
        typeof Years !== "number"
    ) {
        return "Only numbers are allowed";
    }

    // Negative validation
    if (Principal < 0 || Rate < 0 || Years < 0) {
        return "Negative values are not allowed";
    }

    // Zero validation
    if (Principal=== 0 || Rate === 0 || Years === 0) {
        return "Values must be greater than 0";
    }

    // let SI=0;
    let SI=(Principal*Rate*Years)/100;
    SI=SI.toFixed(2)  //o/p decimaluipto 2
    return SI;
    console.log(Principal,Rate,Years)

}
console.log(SimpleIntrest(5000,9.666,5));
console.log(SimpleIntrest(5000,0,5));