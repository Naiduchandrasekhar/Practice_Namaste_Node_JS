const {calculateSum} = require('./sum');
const {multiply} = require('./multiply');

const a = 5;
const b = 10;
const c = 2;

const result = calculateSum(a, b);
const product = multiply(result, c);
console.log(`The sum of ${a} and ${b} is: ${result}`);
console.log(`The product of ${result} and ${c} is: ${product}`);

console.log(__filename)
console.log(__dirname)