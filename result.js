let marks = 75;
let grade;

if (marks >= 80) {
    grade = "A+";
} else if (marks >= 70) {
    grade = "A";
} else if (marks >= 60) {
    grade = "B";
} else if (marks >= 50) {
    grade = "C";
} else {
    grade = "Fail";
}

console.log("Your Grade: " + grade);
