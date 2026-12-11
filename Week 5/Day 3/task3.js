// task 3: largest number of 3
const a = 25, b = 87, c = 42;
 
let largest;
if (a >= b && a >= c) {
  largest = a;
} else if (b >= a && b >= c) {
  largest = b;
} else {
  largest = c;
}
console.log("the largest number is:", largest);