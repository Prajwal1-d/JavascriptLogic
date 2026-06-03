function StrongPasswordCheck(password){

    password = password.trim();

    if(password.length < 8){
        return "not strong";
    }

    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const special = "!@#$%^&*()_+-={}[]|\\:;'<>,.?/~`";
    const number = "0123456789";

    let lowercaseExist = false;
    let uppercaseExist = false;
    let specialExist = false;
    let numberExist = false;

    for(let char of password){

        if(lowercase.includes(char)){
            lowercaseExist = true;
        }
        else if(uppercase.includes(char)){
            uppercaseExist = true;
        }
        else if(special.includes(char)){
            specialExist = true;
        }
        else if(number.includes(char)){
            numberExist = true;
        }
    }

    if(
        lowercaseExist &&
        uppercaseExist &&
        specialExist &&
        numberExist
    ){
        return true;
    }

    return false;
}

console.log(StrongPasswordCheck("Shobit@1234"));
console.log(StrongPasswordCheck("1234"));



// function StrongPasswordCheck(password){

//     return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/
//         .test(password);
// }

// console.log(StrongPasswordCheck("Shobit@1234"));