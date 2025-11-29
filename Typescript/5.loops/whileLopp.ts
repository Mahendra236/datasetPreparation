//whileloop is used to execute a block of code repeatedly as long as a specified condition is true.

// Syntax:
// while (condition) {
//     // code block to be executed
// }

console.log("While Loop Demo:");
console.log("------------------");

//example 1: Basic while loop
let count: number = 1;
while (count <= 5) {
    console.log(`Count: ${count}`); // Output: Count: 1, Count: 2, Count: 3, Count: 4, Count: 5
    count++; // Increment count to avoid infinite loop
}
// Output:
// Count: 1
// Count: 2
// Count: 3
// Count: 4
// Count: 5

//example 2: Sum of first n natural numbers using while loop
let n: number = 5;
let sum: number = 0;
let i: number = 1;
while (i <= n) {
    sum += i;   // sum = sum + i // accumulate sum // add i to sum // add current i to sum
    i++;
}
console.log(`Sum of first ${n} natural numbers is: ${sum}`); // Output: Sum of first 5 natural numbers is: 15

//example 3: Factorial of a number using while loop
let num: number = 4;
let factorial: number = 1;
let j: number = 1;
while (j <= num) {
    factorial *= j; // factorial = factorial * j // multiply j to factorial // multiply current j to factorial
    j++;
}
console.log(`Factorial of ${num} is: ${factorial}`); // Output: Factorial of 4 is: 24   

//example 4: Print even numbers up to a limit using while loop
let limit: number = 10;
let k: number = 2;
console.log(`Even numbers up to ${limit}:`);    
while (k <= limit) {
    console.log(k); // Output: 2, 4, 6, 8, 10
    k += 2; // Increment by 2 to get next even number
}

//example 5: Using while loop with break statement
let m: number = 1;
while (m <= 10) {
    if (m === 6) {
        break; // Exit the loop when m is 6
    }
    console.log(`m: ${m}`); // Output: m: 1, m: 2, m: 3, m: 4, m: 5
    m++;
}


//example 6: Using while loop with continue statement
let p: number = 0;
while (p < 10) {
    p++;
    if (p % 2 === 0) {
        continue; // Skip even numbers
    }
    console.log(`Odd number: ${p}`); // Output: Odd number: 1, 3, 5, 7, 9
}

//example 7: Infinite while loop (commented out to prevent actual infinite loop)
// let q: number = 1;
// while (true) {
//     console.log(`This will run forever: ${q}`);
//     q++;
// }

//example 8: reverse counting using while loop
let r: number = 5;
console.log("Reverse counting:");   
while (r >= 1) {
    console.log(r); // Output: 5, 4, 3, 2, 1
    r--;
}

//example 9: Nested while loop to print a pattern
let rows: number = 4;
let s: number = 1;
console.log("Pattern:");
while (s <= rows) {
    let t: number = 1;
    let line: string = "";
    while (t <= s) {
        line += "* "; // Append star to line
        t++;
    }

    console.log(line); // Print the line of stars
    s++;
}
// Output:
// *
// * *
// * * *
// * * * *

    

// Note: Be cautious with while loops to avoid infinite loops by ensuring the loop condition will eventually become false.

console.log("End of While Loop Demo");



