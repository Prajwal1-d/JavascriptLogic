function MultipicationTable(input,limit) {
    
    if(input<0){
                console.log("not allowed");

        return ;
    }
    for (i = 1; i <= limit; i++) {

        console.log(input * i);
        //console.log(`${input}*${i}=${i*input}`)
    }

}
MultipicationTable(-8,20)