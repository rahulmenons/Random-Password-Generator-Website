const myButton = document.getElementById("myButton");
const generatedPassword = document.getElementById("generatedPassword");

function randomNumber(length,includeLowerCase,includeUpperCase,includeConstants,includeNumbers){
    
    const lowerCaseChar='abcdefghijklmnopqrstuvwxyz'
    const upperCaseChar='ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const constants='!@#$%^&*()_+'
    const numbers='1234567890'

    let availableChar = ""
    let passwordGenerate = ""

    availableChar +=lowerCaseChar ? lowerCaseChar: "";
    availableChar +=upperCaseChar ? upperCaseChar: "";
    availableChar +=constants ? constants: "";
    availableChar +=numbers ? numbers: "";

    for(i=0;i<length;i++){
        const randomNumber = Math.floor(Math.random()*availableChar.length)
        passwordGenerate += availableChar[randomNumber];
    }

    return passwordGenerate;
    generatedPassword.textContent=passwordGenerate;
}

const passwordLength = 25;
const includeLowerCase = false;
const includeUpperCase = false;
const includeConstants = true;
const includeNumbers = true;




myButton.onclick=function(){
    const password = randomNumber(passwordLength,includeLowerCase,includeUpperCase,includeConstants,includeNumbers)
    generatedPassword.textContent=password;
}
