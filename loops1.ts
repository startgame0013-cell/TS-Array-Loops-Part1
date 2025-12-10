const numbers = [10, 13, 20, 25, 38, 35, 40];
const greaterThan20 = numbers.filter((num) => num > 20);
console.log("Numbers greater than 20:", greaterThan20);
// Task 2: Transform
const doubledNumbers = numbers.map((num) => num * 2);
console.log("Numbers doubled:", doubledNumbers);
// Task 3: Reduce
const sumOfNumbers = numbers.reduce((total, num) => total + num, 0);
console.log("Sum of all numbers:", sumOfNumbers);