// to create a palindrome-style number pyramid

function NumberPyramid(Number) {
    for (let i = 1; i <= Number; i++) {
        let lineContent = "";
        for (let space = 1; space <= Number - i; space++) {
            
            lineContent = lineContent + " ";
        }

        for(let count =1;count<=i;count++){

            lineContent = lineContent + count;

        }
        for(let ReverseCount=i-1;ReverseCount>=1;ReverseCount--){
                        lineContent = lineContent +ReverseCount;


        }

        console.log(lineContent)
    }
}

NumberPyramid(8);