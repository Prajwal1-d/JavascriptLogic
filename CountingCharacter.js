// Counting Character Occurrences in a String 

function CountingCharacter(InputString){
    InputString=InputString.toLowerCase();
    if(InputString===""){
        console.log("Empty string");
        return;
    }

    let count={};
    console.log("before opreation",count);
    for(let i=0;i<=InputString.length-1;i++){
        if(!count[InputString[i]]){
            count[InputString[i]]=0;
        }
        count[InputString[i]]=count[InputString[i]]+1;
            }
            console.log("after opreation ",count);

    } 


(CountingCharacter("this is  string 33"));
(CountingCharacter("this is  sTring"));
(CountingCharacter(""));



// function CountCharacters(str) {

//     let occurrences = {};

//     for (let char of str) {

//         if (occurrences[char]) {
//             occurrences[char]++;
//         } else {
//             occurrences[char] = 1;
//         }
//     }

//     return occurrences;
// }

// console.log(CountCharacters("banana"));
// console.log(CountCharacter("banana", "a"));
