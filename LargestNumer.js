function LargestNumber(a){
    if(!a || a.length===0){
        // return "no numbers";
        throw new Error("no numbers")

    }
    let Largest=a[0];
    for(i=1;i<=a.length-1;i++){
        if(a[i]>Largest){
            Largest=a[i];
        }
    }
    return Largest;

}
function LargestNumber2(arr) {
    return Math.max(...arr);
}
console.log(LargestNumber([2,5,1,3]));
console.log(LargestNumber([null]))
console.log(LargestNumber2([2,5,1,3]));


