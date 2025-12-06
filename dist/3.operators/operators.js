"use strict";
//operators in Typescript make use of various symbols to perform operations on data. They can be categorized into several types:
// 1. Arithmetic Operators: Used for mathematical calculations
console.log("Arithmetic Operators Demo:");
console.log("--------------------------");
let a = 10, b = 5;
let sum = a + b; // Addition
let difference = a - b; // Subtraction
let product = a * b; // Multiplication
let quotient = a / b; // Division
let modulus = a % b; // Modulus
console.log(`Sum: ${sum}, Difference: ${difference}, Product: ${product}, Quotient: ${quotient}, Modulus: ${modulus}`); // Output: Sum: 15, Difference: 5, Product: 50, Quotient: 2, Modulus: 0
// 2. Assignment Operators: Used to assign values to variables
let x = 10; // Simple assignment
x += 5; // Equivalent to x = x + 5
console.log(`Value of x after += : ${x}`); // Output: Value of x after += : 15
a = 10;
b = 5; // reset a and b
a = a + b; // equivalent to a += b
//console.log(a); // Output: 15
console.log(a += b); // Output: 20
x *= 2; // Equivalent to x = x * 2
console.log(`Value of x after *= : ${x}`); // Output: Value of x after *= : 30
x -= 10; // Equivalent to x = x - 10
console.log(`Value of x after -= : ${x}`); // Output: Value of x after -= : 20
x /= 4; // Equivalent to x = x / 4
console.log(`Value of x after /= : ${x}`); // Output: Value of x after /= : 5
x %= 3; // Equivalent to x = x % 3
console.log(`Value of x after %= : ${x}`); // Output: Value of x after %= : 2
// 2. Relational Operators: Used to compare values
console.log("\nRelational Operators Demo:");
console.log("--------------------------");
let p = 10, q = 20;
console.log(`p == q: ${p == q}`); // Equal to Output: p == q: false
console.log(`p != q: ${p != q}`); // Not equal to Output: p != q: true
console.log(`p > q: ${p > q}`); // Greater than Output: p > q: false
console.log(`p < q: ${p < q}`); // Less than Output: p < q: true
console.log(`p >= q: ${p >= q}`); // Greater than or equal to Output: p >= q: false
console.log(`p <= q: ${p <= q}`); // Less than or equal to Output: p <= q: true  
//difference between ==(equality) and ===(strict equality)
console.log("\nEquality vs Strict Equality Demo:");
console.log("----------------------------------");
let str1 = "10";
let num1 = 10;
console.log(`str1 == num1: ${str1 == num1}`); // Output: str1 == num1: true (type coercion) // == checks value only with type coercion // converts str1 to number before comparison
console.log(`str1 === num1: ${str1 === num1}`); // Output: str1 === num1: false (no type coercion) // === checks value and type without type coercion // no conversion, types differ
// 3. Logical Operators: Used to combine multiple boolean expressions
console.log("\nLogical Operators Demo:");
console.log("--------------------------");
let isAdult = true;
let hasID = false;
let canVote = isAdult && hasID; // Logical AND
let canEnter = isAdult || hasID; // Logical OR
let isMinor = !isAdult; // Logical NOT
console.log(`isAdult && hasID: ${isAdult && hasID}`); // Logical AND Output: isAdult && hasID: false // both conditions must be true to return true 
console.log(`isAdult || hasID: ${isAdult || hasID}`); // Logical OR Output: isAdult || hasID: true // at least one condition must be true to return true
console.log(`!isAdult: ${!isAdult}`); // Logical NOT Output: !isAdult: false    
console.log(`canVote: ${canVote}`); // Output: canVote: false
console.log(`canEnter: ${canEnter}`); // Output: canEnter: true
console.log(`isMinor: ${isMinor}`); // Output: isMinor: false
//combined logical expressions and relational operators
console.log("\nCombined Logical and Relational Operators Demo:");
console.log("-----------------------------------------------");
console.log(20 > 10 && 5 < 15); // Output: true (both conditions true // logical AND)
console.log(20 < 10 || 5 < 15); // Output: true (one condition true // logical OR)
console.log(!(20 > 10)); // Output: false (negation of true // logical NOT)
//# sourceMappingURL=operators.js.map