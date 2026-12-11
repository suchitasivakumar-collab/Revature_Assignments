//task 5: factorial 
function factorial(n) {
  if (n < 0) return "factorial not defined for negative numbers";
  let result = 1;
  //multiplying using loop 1*2*..n
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log("factorial(5) =", factorial(5));
console.log("factorial(0) =", factorial(0)); 
