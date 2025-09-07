const stringUtils = require('./stringUtils.js');

let testStr = 'This is a test.';
let errorStr = '';

console.log(`'${testStr}':
    Reversed:           ${stringUtils.reverse(testStr)}
    Capitalized:        ${stringUtils.capitalize(testStr)}
    Contains 'test':    ${stringUtils.contains(testStr, 'test')}`
);
console.log();
console.log(`Testing Errors on empty string:
    ${stringUtils.reverse(errorStr)}
    ${stringUtils.capitalize(errorStr)}
    ${stringUtils.contains(testStr, errorStr)}
    ${stringUtils.contains(errorStr, testStr)}`
);