function RandomNumber(min, max){

    if(
        typeof min !== "number" ||
        typeof max !== "number"
    ){
        return "Only numbers allowed";
    }

    if(min > max){
        return "Min cannot be greater than max";
    }

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;
}

console.log(RandomNumber(1, 10));


// Time Complexity

// Only constant operations:

// O(1)

// Space Complexity

// No extra memory:

// O(1)