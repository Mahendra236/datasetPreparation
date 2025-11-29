//for loop mentions initialization, condition, and increment/decrement in a single line

//Syntax:
// for (initialization; condition; increment/decrement) {
//     // code block to be executed
// }

console.log("For Loop Demo:");
console.log("----------------");

//example 1: Basic for loop
for (let count: number = 1; count <= 5; count++)// initialization; condition; increment
{
    console.log(`Count: ${count}`); // Output: Count: 1, Count: 2, Count: 3, Count: 4, Count: 5
}

//example 2: Sum of first n natural numbers using for loop
let n: number = 5;
let sum: number = 0;
for (let i: number = 1; i <= n; i++) {
    sum += i;   // sum = sum + i // accumulate sum // add i to sum // add current i to sum
}
console.log(`Sum of first ${n} natural numbers is: ${sum}`); // Output: Sum of first 5 natural numbers is: 15

//example 3: Factorial of a number using for loop
let num: number = 4;
let factorial: number = 1;
for (let j: number = 1; j <= num; j++) {
    factorial *= j; // factorial = factorial * j // multiply j to factorial // multiply current j to factorial
}
console.log(`Factorial of ${num} is: ${factorial}`); // Output: Factorial of 4 is: 24

//example 4: Print even numbers up to a limit using for loop
let limit: number = 10;
console.log(`Even numbers up to ${limit}:`);
for (let k: number = 2; k <= limit; k += 2) { // increment by 2 to get next even number
    console.log(k); // Output: 2, 4, 6, 8, 10
}   

//example 5: Using for loop with break statement
for (let m: number = 1; m <= 10; m++) {
    if (m === 6) {
        break; // Exit the loop when m is 6
    }

    console.log(`m: ${m}`); // Output: m: 1, m: 2, m: 3, m: 4, m: 5
}

//example 6: Using for loop with continue statement
for (let n1: number = 1; n1 <= 10; n1++) {
    if (n1 % 2 === 0) {
        continue; // Skip even numbers
    }

    console.log(`Odd number: ${n1}`); // Output: Odd number: 1, Odd number: 3, Odd number: 5, Odd number: 7, Odd number: 9
}

//NOTE: The above examples demonstrate the use of for loops in TypeScript for various scenarios including summation, factorial calculation, printing even numbers, and using break and continue statements within the loop.
