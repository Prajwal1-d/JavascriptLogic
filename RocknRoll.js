function RocknRoll(N){
for(let i=1;i<=N;i++){
     if(i%3===0&&i%5===0){
        console.log("RocknRoll");
    }
    else if(i%3===0){
         console.log("Rock");
    }
    else if(i%5===0){
         console.log("Roll");
    }
    else{
    console.log(i);

    }


}

}

console.log(RocknRoll(33))