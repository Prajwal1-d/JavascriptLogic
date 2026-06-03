function NoOfWords(InputSentence){

    const splittedsentence = InputSentence.split(' ')
    console.log(splittedsentence)
    const nonEmptyelements=splittedsentence.filter((element)=>element!='')
    console.log(nonEmptyelements)
    // return splittedsentence.length;
    return nonEmptyelements.length;
}
console.log(NoOfWords("this   is a sentence"));