//task 7: array operations
const numbers = [12, 5, 8, 21, 3];
 
// sum 
let sum = 0;
for (const n of numbers) {
  sum += n;
}
 
// largest element
let largest = numbers[0];
for (const n of numbers) {
  if (n > largest) largest = n;
}
 
// array with only even numbers
const evens = numbers.filter(n => n % 2 === 0);
 
console.log("array:", numbers);
console.log("sum:", sum);
console.log("largest:", largest);
console.log("even numbers:", evens);