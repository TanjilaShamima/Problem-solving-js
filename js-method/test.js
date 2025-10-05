// What is the difference between map(), forEach(), filter(), and reduce()?

// 1. map(): Creates a new array by applying a function to each element of the original array.
// 2. forEach(): Executes a provided function once for each array element. It does not create a new array.
// 3. filter(): Creates a new array with all elements that pass the test implemented by the provided function.
// 4. reduce(): Executes a reducer function (that you provide) on each element of the array, resulting in a single output value.

// example

const numbers = [1, 2, 3, 4, 5];

// map()
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// forEach()
numbers.forEach(num => console.log(num)); // 1 2 3 4 5

// filter()
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4]

// reduce()
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum); // 15