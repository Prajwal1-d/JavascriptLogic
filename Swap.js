// function swap(a, b) {

//     let temp = a;

//     a = b;

//     b = temp;

//     console.log("After Swap:");
//     console.log("a =", a);
//     console.log("b =", b);
// }

// swap(10, 20);


// function swap(a, b) {

//     a = a + b;

//     b = a - b;

//     a = a - b;

//     console.log("a =", a);
//     console.log("b =", b);
// }

// swap(10, 20);


// Swapping Using Destructuring (Modern JavaScript)
function swap(a, b) {

    [a, b] = [b, a];

    console.log("a =", a);
    console.log("b =", b);
}

swap(10, 20);