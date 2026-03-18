const validator = require('validator');
const chalk = require('chalk');

const email = "email@gmail.com";
const url = "wrong-link";
const phone = "555-123-456";
const isEmailValid = validator.isEmail(email);
const isUrlValid = validator.isURL(url);
const isPhoneValid = validator.isMobilePhone(phone, 'any');

console.log(
    isEmailValid
        ? chalk.green(`Email "${email}" is valid`)
        : chalk.red(`Email "${email}" isn't valid`)
);

console.log(
    isUrlValid
        ? chalk.green(`URL "${url}" is valid`)
        : chalk.red(`URL "${url}" isn't valid`)
);

console.log(
    isPhoneValid
        ? chalk.green(`Phone "${phone}" is valid`)
        : chalk.red(`Phone "${phone}" isn't valid`)
)