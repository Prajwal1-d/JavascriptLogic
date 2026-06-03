
function MatrixMultiplication(A, B){

    const rowsA = A.length;
    const colsA = A[0].length;

    const rowsB = B.length;
    const colsB = B[0].length;

    // Validation
    if(colsA !== rowsB){
        return "Matrix multiplication not possible";
    }

    let result = [];

    // Create result matrix
    for(let i = 0; i < rowsA; i++){

        result[i] = [];

        for(let j = 0; j < colsB; j++){

            result[i][j] = 0;

            for(let k = 0; k < colsA; k++){

                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }

    return result;
}

console.log(
    MatrixMultiplication(
        [[1,2],[3,4]],
        [[5,6],[7,8]]
    )
);


// Matrix Multiplication in JavaScript

// Matrix multiplication means:

// rows of first matrix × columns of second matrix
// Condition for Matrix Multiplication

// If matrix sizes are:

// A=m×n
// B=n×p

// then multiplication is possible.

// Result matrix becomes:

// m×p

// C[i][j] = Σ(k=0 to n-1) A[i][k] × B[k][j]*********************************************************