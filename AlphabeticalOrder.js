function AlphabeticalOrder(InputString) {
    if (InputString.length === 0) {
        return "String needed";
    }
    InputString = InputString.toLowerCase().replace(/ /g,'');

    for (i = 0; i < InputString.length-1; i++) {
        if (InputString[i] > InputString[i + 1]) {
            return false;
        }
    }
    return true;

}
console.log(AlphabeticalOrder("AlphabeticalOrder"));
console.log(AlphabeticalOrder("ab cd"));
console.log(AlphabeticalOrder(""));