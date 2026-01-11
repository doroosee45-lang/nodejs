const { sum } = require('./file');

const args = process.argv.slice(2);
if (args.length !== 2) {
    console.error('Usage: node app.js <num1> <num2>');
    process.exit(1);
}

const num1 = parseFloat(args[0]);
const num2 = parseFloat(args[1]);

if (isNaN(num1) || isNaN(num2)) {
    console.error('Les arguments doivent être des nombres');
    process.exit(1);
}

console.log(`Somme : ${sum(num1, num2)}`);
