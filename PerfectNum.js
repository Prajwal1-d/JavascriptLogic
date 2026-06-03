function isPerfectNum(InputNum){

    if(InputNum<1){
        return "Positive number required"
    }

    let arr=[];
    let sum=0;

    for(i=1;i<InputNum;i++){
        if(InputNum%i===0){
            arr.push(i);
            sum=sum+i;

        }
    }
    if(sum==InputNum){
        return "is Perfect Number";
    }
    return "not perfect number";

console.log(arr);
console.log(sum);

}
console.log(isPerfectNum(0));
console.log(isPerfectNum(-22));
console.log(isPerfectNum(28));

// optimized o(squrt(n))
//  let sum = 1;

//     for(let i = 2; i <= Math.sqrt(num); i++){

//         if(num % i === 0){

//             sum += i;

//             if(i !== num / i){
//                 sum += num / i;
//             }
//         }
//     }