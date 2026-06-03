function WordOccurrences(InputSen){
    let words=InputSen.toLowerCase().split(" ");

    let count={};
    for(let word of words){
        if(count[word]){
            count[word]++
                console.log(count);

        }
        else{
            count[word]=1;
        }
    console.log(count);

    }
    console.log(count);

    return count;

}
 console.log(WordOccurrences("this is this is javascript"));


//  Time Complexity

// Each word visited once:

// O(n)

// Space Complexity

// Stores unique words:

// O(n)


//  for(let word of InputSen.toLowerCase().split(" ")){

//         count[word] = (count[word] || 0) + 1;
//     }

//     return count;
// }