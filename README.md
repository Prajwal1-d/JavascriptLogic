# jslogic (JavaScript Exercises)

This repo contains a collection of standalone JavaScript algorithm/exercise files plus a few Node.js scripts that take user input.

> Note: The `Mern/` folder (React app) is removed from this project.

## Project Structure

### Root (`jslogic/`)
Standalone JavaScript programs (typically run with Node). Examples from the current folder:
- `Prime.js` — prime checking
- `Factorial.js` — factorial
- `Palindromes.js` / `PalindromicSubstrings.js` — palindrome logic
- `MatrixMultiplication.js` / `TransposeMatrix.js` — matrix operations
- `StrongPasswordCheck.js` — password strength rules
- (and many more listed below)

### `UserInput/`
Node scripts that use `prompt-sync` to read inputs:
- `UserInput.js` — greets the user
- `Alarm.js` — sets an alarm time and schedules with `setTimeout`
- `RollDice.js` — rolls dice based on user-provided dice count and sides

## Quick List of All Questions (files)
- `AlphabeticalOrder.js` — arrange strings/names alphabetically
- `AnagramsChecker.js` — check if two strings are anagrams
- `ArmstrongNum.js` — Armstrong/Narcissistic number check
- `Average.js` — compute average
- `CelToFaranite.js` — Celsius to Fahrenheit conversion
- `CountingCharacter.js` — count characters in a string
- `Exponent.js` — exponentiation/power logic
- `Factorial.js` — factorial of a number
- `Factors.js` — factor listing / factors computation
- `LargestNumer.js` — find the largest number among inputs
- `Leapyear.js` — leap year check
- `MatrixMultiplication.js` — multiply matrices
- `MultipicationTable.js` — multiplication table generation
- `NoofWords.js` — count words
- `NumberPyramid.js` — print number pyramid pattern
- `Palindromes.js` — palindrome check
- `PalindromicSubstrings.js` — find palindromic substrings
- `Parentheses.js` — parentheses validity/balancing logic
- `PerfectNum.js` — perfect number check
- `Prime.js` — prime check / prime-related logic
- `RandomNum.js` — generate random numbers
- `reverseString.js` — reverse a string
- `RocknRoll.js` — Rock-Paper-Scissors type logic (as named)
- `SimpleIntrest.js` — simple interest
- `StrongPasswordCheck.js` — password strength validation
- `Sumofdigts.js` — sum of digits
- `Swap.js` — swapping logic
- `TipCalculator.js` — tip calculation
- `TransposeMatrix.js` — transpose a matrix
- `VowelsConsonants.js` — count/identify vowels and consonants
- `WordOccurrences.js` — count occurrences of words

### `UserInput/` files
- `UserInput.js` — greeting via prompt
- `Alarm.js` — alarm scheduling via prompt
- `RollDice.js` — dice rolling via prompt

## How to Run

### Run a root script
```bash
node Prime.js
```

### Run a user-input script
```bash
node UserInput/RollDice.js
```

### Requirement
`UserInput/*.js` uses `prompt-sync`. If you get a module error, install it in your environment:
```bash
npm i prompt-sync
```

## Next Step (for GitHub upload)
Initialize git (if needed), create a GitHub repo, then commit and push from `jslogic/`.


