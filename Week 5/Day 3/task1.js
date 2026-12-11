//task 1 : calc simple interest
const principal = 10000; 
const rate = 5;          
const time = 3;          

// formula: SI = (P * R * T) / 100
const simpleInterest = (principal * rate * time) / 100;
const totalAmount = principal + simpleInterest;

console.log("simple Interest:", simpleInterest);
console.log("total Amount:", totalAmount);