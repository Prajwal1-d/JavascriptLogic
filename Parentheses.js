function Parentheses(InputString){

let Arr=[];
let pairs={
    "}":"{",
    ")":"(",
    "]":"["
}
//opening bracets
for(let char of InputString){
    if(char==="{"||char==="["||char==="(") {
        Arr.push(char);
        
        
    }
    //closing brackets
    else if(char==="}"||char==="]"||char===")"){

        //empty Arr
        if(Arr.length===0){
            return false;
        }
        let top=Arr.pop();
        if(top!=pairs[char]){
            return false;
        }

    }
}


console.log(Arr);
        return Arr.length === 0;


}

console.log(Parentheses("({[()]})"));
console.log(Parentheses("({[})"));

//Important Concept

// Stack works because:

// Last Opened → First Closed

// LIFO.

// Time Complexity

// Every character processed once:

// O(n)

// Space Complexity

// Worst case:

// "(((([[{{"

// All stored in stack:

// O(n)

// Cleaner Professional Version

// function BalancedParentheses(str){

//     let stack = [];

//     let map = {
//         ")" : "(",
//         "]" : "[",
//         "}" : "{"
//     };

//     for(let char of str){

//         if(["(","[","{"].includes(char)){

//             stack.push(char);
//         }
//         else if(map[char]){

//             if(stack.pop() !== map[char]){
//                 return false;
//             }
//         }
//     }

//     return stack.length === 0;
// }

// console.log(BalancedParentheses("{[()]}"));