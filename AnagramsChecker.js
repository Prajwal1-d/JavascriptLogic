function isAnagram(a,b){

    if(a.length!==b.length){
        return "not anagram";
    }
    let counta={};
    let countb={};
    for (let char of a){
        if(counta[char]){
            counta[char]++;
        }
        else{
            counta[char]=1;
        }
    }
            console.log(counta);

     for (let char of b){
        if(countb[char]){
            countb[char]++;
        }
        else{
            countb[char]=1;
        }
    }
                console.log(countb);

    for(let key in counta){
        if(counta[key]!==countb[key]){
            return  false;
        }
    }
            return true;

console.log(a,b);
}
console.log(isAnagram("pools","spool"));
console.log(isAnagram("pools","dpool"));


// function areAnagrams(s1, s2){

//     s1 = s1.toLowerCase().replace(/\s/g, "");
//     s2 = s2.toLowerCase().replace(/\s/g, "");

//     if(s1.length !== s2.length){
//         return false;
//     }

//     return s1.split('').sort().join('') ===
//            s2.split('').sort().join('');
// }

// console.log(areAnagrams("listen", "silent"));
// console.log(areAnagrams("dirty room", "dormitory"));