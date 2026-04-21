const input = require('readline-sync');

let password;
let isValid = false;

do {
    password = input.question(
        `Create a password that contains the following:
        - At least 8 characters
        - At least one uppercase letter
        - At least one number
        Create your password now: `
    );

    isValid = password.length >= 8 &&
        /[A-Z]/.test(password) &&
        /[0-9]/.test(password);

    if (!isValid) {
        console.log("Invalid password. Try again.");
    }

} while (!isValid);

console.log("Password accepted. Access granted.");