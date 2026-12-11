//task 10: inheritance

//parent class
class Employee {
  constructor(name, id, salary) {
    this.name = name;
    this.id = id;
    this.salary = salary;
  }
 
  displayDetails() {
    console.log(`name: ${this.name}`);
    console.log(`ID: ${this.id}`);
    console.log(`salary: ${this.salary}`);
  }
}
 
//child class
class PermanentEmployee extends Employee {
  constructor(name, id, salary, bonus) {
    super(name, id, salary); 
    this.bonus = bonus;
  }
 
// overrides displayDetails() to also show bonus and total salary
  displayDetails() {
    super.displayDetails();
    console.log(`bonus: ${this.bonus}`);
    console.log(`total Salary: ${this.salary + this.bonus}`);
  }
}
 
const emp = new Employee("lucas", 1, 30000);
const permEmp = new PermanentEmployee("jake", 2, 50000, 8000);
 
console.log("--- employee ---");
emp.displayDetails();
console.log("--- permanent Employee ---");
permEmp.displayDetails();