function TransposeMatrix(InputMatrix) {

    const NoofRows = InputMatrix.length;
    const NoofCols = InputMatrix[0].length;

    const Result = [];

    for(let i = 0; i < NoofCols; i++){

        Result[i] = [];

        for(let j = 0; j < NoofRows; j++){

            Result[i][j] = InputMatrix[j][i];
        }
    }

    return Result;
}

console.log(TransposeMatrix([[3,4],[5,6],[12,42]]));