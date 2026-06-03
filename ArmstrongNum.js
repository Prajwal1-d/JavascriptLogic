function ArmstrongNumber(num) {
    

    let original = num;
     if (typeof num !== "number") {
        return "Only numbers allowed";
    }

    if (!Number.isInteger(num)) {
        return "Only integers allowed";
    }

    if (num < 0) {
        return false;
    }

    let sum = 0;

    let digits = num.toString().length;

    while (num > 0) {

        let digit = num % 10;

        sum += digit ** digits;

        num = Math.floor(num / 10);
    }

    return sum === original;
}

console.log(ArmstrongNumber(153));
console.log(ArmstrongNumber(123));
