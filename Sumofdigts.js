function Sumofdigit(input){
    if (input === 0) {
        return 0;
    }
    if(input<0){
        return "only positive";
    }
    return input%10 + Sumofdigit(Math.floor(input/10));
}
console.log(Sumofdigit(233));
console.log(Sumofdigit(-233))


//another method 1.convert to string 2.split string 3.for each parseInt sum 4.sumofdigt +=parseint(sum)