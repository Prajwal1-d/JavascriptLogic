

// function smallest(a,b,c){
//     if(a<b && a<c){
//         return a;
//     }
//     else if(b<a && b<c){
//         return b;
//     }
//     else{
//         return c;
//     }
//     return a;
// }

function reverseString(a){
    if(typeof a !== "string"){
        console.log("only string allowed");
        
        
    }
    let result ="";
    for(i=a.length-1;i>=0;i--){
        result=result+a[i];
    }
    return result;


}
console.log(reverseString(132))
