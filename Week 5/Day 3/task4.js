//task 4: grade calc
const percent = 78;

let grade;
if (percent < 0 || percent > 100) {
  grade = "invalid grade";
} else if (percent >= 90) {
  grade = "A";
} else if (percent >= 75) {
  grade = "B";
} else if (percent >= 50) {
  grade = "C";
} else {
  grade = "F";
}

console.log("grade: ", percent, "% -> ", grade);