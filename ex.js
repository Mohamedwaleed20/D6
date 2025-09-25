// You are creating a small program to calculate and display the report of a student based on their grades.

// Create variables to store the following information:

// Student’s name (e.g., "Rwan")

// Student’s age (e.g., 17)

// Student’s grades in three subjects:

// Math

// Science

// Arabic

// Then perform the following calculations:

// Calculate the total score.

// Calculate the average score.

// Check if the student has passed (total score is greater than or equal to 150).

// Check if the student is excellent (all subject scores are greater than or equal to 90).

// Finally, print all the information using console.log().

// input
var name = "rwan";
var age = 24;
var Math = 95;
var science = 88;
var arabic = 92;

// operation

var totalScore = Math + science + arabic;
var averageScore = totalScore / 3;
var isPassed = totalScore >= 150; //true
var isExcellent = Math >= 90 && science >= 90 && arabic >= 90; //false

// output
console.log(totalScore);
console.log("avarage ", averageScore);
console.log(isPassed);
console.log(isExcellent);
