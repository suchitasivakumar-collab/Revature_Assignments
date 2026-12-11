//task 9 : student object
const student = {
  name: "suchita sivakumar",
  rollNo: 97,
  grades: [99, 100, 92],

  getAverage() {
    let total = 0;
    for (const m of this.grades) total += m;
    return total / this.grades.length;
  }
};

console.log("name:", student.name);
console.log("roll number:", student.rollNo);
console.log("grades:", student.grades);
console.log("average:", student.getAverage().toFixed(2));
