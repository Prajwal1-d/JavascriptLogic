function Factorial(a){
    let result=1;
    
    if(a<0){
        return "only positive nuber";
    }
    for(i=a;i>0;i--){
        result = result*i;
        // console.log(i);

    }

    return result;
}
function FactorialRecurssion(a){
    if(a<0){
        console.log("only positive nuber");
    }
    if(a===0||a==1){
         return 1;
    }
    return a* FactorialRecurssion(a-1) ;

}
console.log(Factorial(0));
console.log(Factorial(-9));
console.log("reccursion");
console.log(FactorialRecurssion(4));

