// ternary operator
// syntax: condition ? expr1 : expr2
// if condition is true, expr1 is returned; otherwise, expr2 is returned
console.log("Ternary Operator Demo:");
console.log("-----------------------");

let age: number = 18;
let eligibility: string = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";
console.log(`Age: ${age}, Eligibility: ${eligibility}`); // Output: Age: 18, Eligibility: Eligible to vote

age = 16;
eligibility = (age >= 18) ? "Eligible to vote" : "Not eligible to vote";
console.log(`Age: ${age}, Eligibility: ${eligibility}`); // Output: Age: 16, Eligibility: Not eligible to vote

// Example: Nested ternary operator
let score: number = 85;
let grade: string = (score >= 90) ? "A" :
                    (score >= 80) ? "B" :
                    (score >= 70) ? "C" :
                    (score >= 60) ? "D" : "F";
console.log(`Score: ${score}, Grade: ${grade}`); // Output: Score: 85, Grade: B

score = 60;
grade = (score >= 90) ? "A" :
        (score >= 80) ? "B" :
        (score >= 70) ? "C" :       
        (score >= 60) ? "D" : "F";
console.log(`Score: ${score}, Grade: ${grade}`); // Output: Score: 55, Grade: F

