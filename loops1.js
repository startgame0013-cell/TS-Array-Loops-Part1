var numbers = [10, 13, 20, 25, 38, 35, 40];
var greaterThan20 = numbers.filter(function (num) { return num > 20; });
console.log("Numbers greater than 20:", greaterThan20);
// Task 2: Transform
var doubledNumbers = numbers.map(function (num) { return num * 2; });
console.log("Numbers doubled:", doubledNumbers);
// Task 3: Reduce
var sumOfNumbers = numbers.reduce(function (total, num) { return total + num; }, 0);
console.log("Sum of all numbers:", sumOfNumbers);
