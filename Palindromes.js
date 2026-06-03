function Palindromes(InputString){
    for(i=0;i<InputString.length/2;i++){
        if(InputString[i] !==InputString[InputString.length-1-i]){
            return false;
        }
    }
    return true;
console.log(InputString);

}
console.log(Palindromes("madam"))

// function palindrome(str) {

//     let reversed = str.split("").reverse().join("");

//     return str === reversed;
// }

// console.log(palindrome("madam"));