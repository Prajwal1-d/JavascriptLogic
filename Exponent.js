// function ExponentResult(a,e){

//     let Result =1;
// for(i=1;i<=e;i++){
//     Result=a*Result;

// }
// return Result;
// // console.log(a,e);
// }
// console.log(ExponentResult(2,3));
function exponent(a, e) {

    if (e === 0) {
        return 1;
    }

    return a * exponent(a, e - 1);
}

console.log(exponent(2, 3));