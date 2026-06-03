function Average(Arr) {
    let Sum = 0;
      if (Arr.length === 0) {
        return 0;
    }
    for (i = 0; i < Arr.length; i++) {
        Sum += Arr[i];

    }
    let Avg = Sum / Arr.length;
    return Avg;
}
console.log(Average([2, 4, 1, 6, 8]));
console.log(Average([]));

// function average(arr) {

//     let sum = arr.reduce((acc, curr) => acc + curr, 0);

//     return sum / arr.length;
// }

// console.log(average([2,4,1,6,8]));