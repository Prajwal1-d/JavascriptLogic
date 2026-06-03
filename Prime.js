function isPrime(InputNumber){

    if(InputNumber<=0){
        return false;
    }
    if (InputNumber % 2 === 0) {
        return false;
    }
    for(i=2;i<InputNumber;i++){
        if(InputNumber%i===0){
            return false;
            break;
        }
    }return true;

}
console.log(isPrime(17));

// Check only odd numbers till square root
    // for (let i = 3; i <= Math.sqrt(inputNumber); i += 2) {

    //     if (inputNumber % i === 0) {
    //         return false;
    //     }
    // }

    // return true;