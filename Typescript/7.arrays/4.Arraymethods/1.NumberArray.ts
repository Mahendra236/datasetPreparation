// Array Method Number Array is a Typescript file that demonstrates various array methods and functionalities using number arrays.
// It includes examples of built-in array methods, functions returning arrays, and functions with rest parameters.
// This file serves as a guide for understanding how to work with number arrays in TypeScript.

console.log("Number Array Methods Demo:");
console.log("-------------------");

let numbers: number[] = [10, 20, 30, 40, 50];
let doubledNumbers = numbers.map(num => num * 2);//using map to double each number in the array
//map() creates a new array populated with the results of calling a provided function on every element in the calling array
// Here, num => num * 2 is an arrow function that takes each number and returns its double  
// The result is stored in the doubledNumbers array
//Output the original and doubled arrays
// map() does not modify the original array; it returns a new array
// Therefore, numbers array remains unchanged
// map() is useful for transforming data in an array without mutating the original array
//mutating means changing the original data structure
console.log("Original Numbers:", numbers);
console.log("Doubled Numbers using map():", doubledNumbers);//Output: [20, 40, 60, 80, 100]

console.log("-------------------");

// Example: Function returning an array of numbers
function generateEvenNumbers(count: number): number[] {//function to generate an array of even numbers
    let evenNumbers: number[] = [];//initialize an empty array
    for (let i = 0; i < count; i++) {
        evenNumbers.push(i * 2);//push even numbers into the array
    }
    //push() adds one or more elements to the end of an array and returns the new length of the array
    // Here, i * 2 generates even numbers starting from 0
    // For example, if count is 5, the array will contain [0, 2, 4, 6, 8]
    // The function returns the array of even numbers/
    //push() modifies the original array by adding new elements to it
    // Therefore, evenNumbers array is updated with each push operation
    // This function is useful for generating a sequence of even numbers based on the specified count

    return evenNumbers;//return the array of even numbers
}
let evens = generateEvenNumbers(5);//calling the function to generate first 5 even numbers
console.log("Generated Even Numbers:", evens);//Output: [0, 2, 4, 6, 8]
console.log("length of Even Numbers array:", evens.length);//Output: 5
console.log("-------------------");


// Example: Function with rest parameters to calculate sum of numbers
function calculateSum(...nums: number[]): number {//function to calculate sum using rest parameters
    //rest parameters allow a function to accept an indefinite number of arguments as an array  
    return nums.reduce((acc, curr) => acc + curr, 0);//using reduce to calculate the sum of numbers
    //reduce() executes a reducer function on each element of the array, resulting in a single output value
    // Here, (acc, curr) => acc + curr is an arrow function that takes an accumulator (acc) and the current value (curr) and returns their sum
    // The initial value of the accumulator is set to 0
    // The function returns the total sum of all numbers passed as arguments
}
let sum1 = calculateSum(10, 20, 30);//calling the function with 3 numbers
let sum2 = calculateSum(5, 15, 25, 35, 45);//calling the function with 5 numbers
console.log("Sum of 10, 20, 30:", sum1);//Output: 60
console.log("Sum of 5, 15, 25, 35, 45:", sum2);//Output: 125
console.log("-------------------");

// Example: Using filter to get numbers greater than a certain value
let numberArray: number[] = [10, 20, 30, 40, 50 , 60 , 5, 15, 25, 35, 45];
let filteredNumbers = numberArray.filter(num => num > 25);//using filter to get numbers greater than 25
//filter() creates a new array with all elements that pass the test implemented by the provided function    
// Here, num => num > 25 is an arrow function that tests if each number is greater than 25
// The result is stored in the filteredNumbers array
console.log("Numbers greater than 25 using filter():", filteredNumbers);//Output: [30, 40, 50, 60, 35, 45]
console.log("-------------------");

// Example: Using reduce to calculate the product of all numbers in the array
let product = numberArray.reduce((acc, curr) => acc * curr, 1);//using reduce to calculate the product of all numbers
// Here, (acc, curr) => acc * curr is an arrow function that takes an accumulator (acc) and the current value (curr) and returns their product
// The initial value of the accumulator is set to 1
console.log("Product of all numbers using reduce():", product);//Output: 10*20*30*40*50*60*5*15*25*35*45 = 1411200000000000
console.log("-------------------");

// Example: Using forEach to print each number in the array
console.log("Using forEach to print each number:");
numberArray.forEach(num => console.log(num));
//forEach() executes a provided function once for each array element
// Here, num => console.log(num) is an arrow function that logs each number to the console
console.log("-------------------");

// Example: Using find to get the first number greater than a certain value
let firstGreaterThan30 = numberArray.find(num => num > 30);//using find to get the first number greater than 30
//find() returns the value of the first element in the array that satisfies the provided testing function
// Here, num => num > 30 is an arrow function that tests if each number is greater than 30
console.log("First number greater than 30 using find():", firstGreaterThan30);//Output: 40
console.log("-------------------");

// Example: Using some to check if any number is greater than a certain value
let anyGreaterThan50 = numberArray.some(num => num > 50);//using some to check if any number is greater than 50
//some() tests whether at least one element in the array passes the test implemented by the provided function
// Here, num => num > 50 is an arrow function that tests if each number is greater than 50
console.log("Any number greater than 50 using some():", anyGreaterThan50);//Output: true
console.log("-------------------");
// Example: Using every to check if all numbers are greater than a certain value
let allGreaterThan5 = numberArray.every(num => num > 5);//using every to check if all numbers are greater than 5
//every() tests whether all elements in the array pass the test implemented by the provided function
// Here, num => num > 5 is an arrow function that tests if each number is greater than 5
console.log("All numbers greater than 5 using every():", allGreaterThan5);//Output: false
console.log("-------------------");

// End of Number Array Methods Demo