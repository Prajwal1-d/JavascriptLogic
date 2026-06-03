// function VowelsConsonant(InputString) {

//     let vowels = 0;
//     let consonants = 0;

//     for (let i = 0; i < InputString.length; i++) {

//         let ch = InputString[i].toLowerCase();

//         if (
//             ch === "a" ||
//             ch === "e" ||
//             ch === "i" ||
//             ch === "o" ||
//             ch === "u"
//         ) {
//             vowels++;
//         } else {
//             consonants++;
//         }
//     }

//     return {
//         vowels: vowels,
//         consonants: consonants
//     };
// }

// console.log(VowelsConsonant("abaracadabra"));

function count(str) {

    let vowels = 0;
    let consonants = 0;

    let vowelLetters = "aeiou";

    for (let char of str.toLowerCase()) {

        // Check only alphabets
        if (char >= "a" && char <= "z") {

            if (vowelLetters.includes(char)) {
                vowels++;
            } else {
                consonants++;
            }
        }
    }

    return { vowels, consonants };
}

console.log(count("abara cadabra 123"));