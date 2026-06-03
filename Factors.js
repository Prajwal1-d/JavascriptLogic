function Factors(InputNumber){
let arr=[];
if(InputNumber<1){
    console.log("need +ve number")
}
for(let i=1;i<Math.sqrt(InputNumber);i++){
    if(InputNumber % i ===0){
        arr.push(i)
         if (i !== InputNumber / i) {
                arr.push(InputNumber / i);
            }
    }


}    return arr.sort((a, b) => a - b);


}
console.log(Factors(1200));
// (a, b) => a - b

// This tells JavaScript:

// negative → keep a before b
// positive → move b before a
// zero → keep same order