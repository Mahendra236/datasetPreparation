// javascript is dynamically typed programming language meaning you don't have to declare variable types explicitly.

let age = 25; // age is a number
console.log(typeof(age)); // Output: number typeof operator returns the type of the variable
console.log("Age:", age); // Output: Age: 25
age = "twenty five"; // now age is a string
console.log(typeof(age)); // Output: string
console.log("Age:", age); // Output: Age: twenty five

//javascript is not type safety language meaning it allows operations between different types without throwing errors.

let score = 100;
let bonus = "Creited"; // bonus is a string

//bonus = 50; // now bonus is a number

let totalScore = score + bonus; // JavaScript allows adding number and string
console.log("Total Score:", totalScore); // Output: Total Score: 150

let result ="20" + 29; // JavaScript allows concatenation of string and number
console.log(result); // Output: The score is 29