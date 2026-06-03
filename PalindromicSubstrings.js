function Palindromes(InputString){
    for(i=0;i<InputString.length/2;i++){
        if(InputString[i] !==InputString[InputString.length-1-i]){
            return false;
        }
    }
    return true;

}



const result=[];


function PalindromicSubstrings(InputString){

    for(let i=0;i<InputString.length;i++){

        for(let j=i+1;j<=InputString.length;j++){
            const SubString=InputString.slice(i,j);
            if( SubString.length > 1 &&
                Palindromes(SubString)){
                result.push(SubString);
            }

        }
    }

return result;

}

console.log(PalindromicSubstrings("abcd"));
console.log(PalindromicSubstrings("madam"));
console.log(PalindromicSubstrings("madamhsajradarfndi"));