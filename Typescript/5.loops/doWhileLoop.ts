//dowhileloop loop means the loop will execute at least once before checking the condition

// Syntax:
// do {
//     // code block to be executed
// } while (condition); 
console.log("------------------");  
//example 1: Basic do-while loop

console.log("Do-While Loop Demo:");
console.log("------------------");
let count: number = 1;
do {
    console.log(`Count: ${count}`); // Output: Count: 1, Count: 2, Count: 3, Count: 4, Count: 5
    count++; // Increment count to avoid infinite loop
} while (count <= 5);

//example 2: Sum of first n natural numbers using do-while loop
let n: number = 5;
let sum: number = 0;
let i: number = 1;
do {
    sum += i;   // sum = sum + i // accumulate sum // add i to sum // add current i to sum
    i++;
} while (i <= n);
console.log(`Sum of first ${n} natural numbers is: ${sum}`); // Output: Sum of first 5 natural numbers is: 15

//example 3: Factorial of a number using do-while loop
let num: number = 4;
let factorial: number = 1;
let j: number = 1;
do {
    factorial *= j; // factorial = factorial * j // multiply j to factorial // multiply current j to factorial
    j++;
}
while (j <= num);
console.log(`Factorial of ${num} is: ${factorial}`); // Output: Factorial of 4 is: 24

//example 4: Print even numbers up to a limit using do-while loop
let limit: number = 10;
let k: number = 2;
console.log(`Even numbers up to ${limit}:`);
do {
    console.log(k); // Output: 2, 4, 6, 8, 10
    k += 2; // Increment by 2 to get next even number
}
while (k <= limit);

//example 5: Using do-while loop with break statement
let m: number = 1;
do {
    if (m === 6) {
        break; // Exit the loop when m is 6
    }
    console.log(`m: ${m}`); // Output: m: 1, m: 2, m: 3, m: 4, m: 5
    m++;
} while (m <= 10);  

//example 6: Using do-while loop with continue statement
let n1: number = 0;
do {
    n1++;
    if (n1 % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log(`Odd number: ${n1}`); // Output: Odd number: 1, Odd number: 3, Odd number: 5, Odd number: 7, Odd number: 9
}
while (n1 < 10);

// Note: In all examples, the do-while loop ensures that the code block is executed at least once before checking the loop condition.
// This is particularly useful when the initial execution of the loop body is required regardless of the condition.
// Output:
// Do-While Loop Demo:
// ------------------
// Count: 1
// Count: 2
// Count: 3 
// Count: 4
// Count: 5
// Sum of first 5 natural numbers is: 15

// Factorial of 4 is: 24
// Even numbers up to 10:
// 2    

// 4
// 6
// 8
// 10   

// m: 1
// m: 2 
// m: 3
// m: 4
// m: 5
// Odd number: 1
// Odd number: 3
// Odd number: 5
// Odd number: 7
// Odd number: 9



