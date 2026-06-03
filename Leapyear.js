function Leapyear(year){
    // if(year%2==0){
    //     return true;
    // }
    // else{
    //     return false;
    // }
    if(typeof year==="string"){
        return "only numbers";
    }
    return year%4===0 ? true :false;
}
console.log(Leapyear("4004"))