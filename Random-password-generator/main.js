const passwordBox = document.querySelector('#Password');
const UpperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LowerCase = 'abcdefghijklmnopqrstuvwxyz';
const Numbers = '0123456789';
const Symbol = '`~!@#$%^&*()_+=-[]|\{}?></":';

const alChars = UpperCase + LowerCase + Numbers + Symbol;


let length = 8;
function GeneratePassword() {
    let Password = '';
    Password += UpperCase[Math.floor(Math.random() * UpperCase.length)];
    Password += LowerCase[Math.floor(Math.random() * LowerCase.length)];
    Password += Numbers [Math.floor(Math.random()  * Numbers.length)];
    Password += Symbol[Math.floor(Math.random() * Symbol.length)];

    while (length > Password.length) {
        Password +=alChars [Math.floor(Math.random()  * alChars.length)]
        
    }

    passwordBox.value = Password;

};

// This function is to reset the password
function Reset() {
    passwordBox.value = '';

};

// This function is to copy the exit password
function Copy() {
    // It used to select the text inside the input field
    passwordBox.select();
    // It used to copy the password and store in clipboard
 navigator.clipboard.writeText(passwordBox.value);

};

