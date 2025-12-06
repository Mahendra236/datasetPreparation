//Arrow functions meamn functions defined using the arrow syntax(=>). They provide a concise way to write functions and lexically bind the this value.
//Arrow Function also called as Fat Arrow Function and Lambda Function.
// Syntax: (parameters) => { // function body }
// Here is an example:
console.log("Arrow Function Demo:");
console.log("-------------------");

// Arrow function with no parameters and no return type(void)
console.log("No parameters and no return type in Arrow Function Demo:");

let gteet=() : void => {//arrow function with no parameters and no return type(void)
    console.log("Hello, welcome to TypeScript arrow functions!");//Output: Hello, welcome to TypeScript arrow functions!
}
gteet();

console.log("-------------------");

// Arrow function with parameters and return type
console.log("parameters and return type in Arrow Function Demo:");

let sum = (a: number, b: number): number => {//arrow function with two parameters(a,b) and return type number(Number)
    return a + b;
}
console.log(`Sum of 7 and 8 is: ${sum(7, 8)}`);//calling the arrow function using the variable and logging the return value //Output: Sum of 7 and 8 is: 15
console.log("-------------------");

// Arrow function with rest parameters
console.log("rest parameters in Arrow Function Demo:");
let multiply = (...nums: number[]): number => {//arrow function with rest parameters(nums) and return type number(Number)
    return nums.reduce((acc, curr) => acc * curr, 1);//using reduce method to multiply all numbers in the array//acc is accumulator, curr is current value
}   
console.log(`Product of 2, 3, 4 is: ${multiply(2, 3, 4)}`);//calling the arrow function using the variable and logging the return value //Output: Product of 2, 3, 4 is: 24
console.log("-------------------");

// Arrow function to find the maximum number among given numbers
console.log("Find Maximum in Arrow Function Demo:");
let findMax = (...numbers: number[]): number => {//arrow function with rest parameters(numbers) and return type number(Number)
    return Math.max(...numbers);//using Math.max to find the maximum number in the array
}   
console.log(`Maximum number among 10, 25, 5, 40 is: ${findMax(10, 25, 5, 40)}`);//calling the arrow function using the variable and logging the return value //Output: Maximum number among 10, 25, 5, 40 is: 40
console.log("-------------------");

// Example 2: Arrow function to calculate the average of given numbers
let calculateAverage = (...numbers: number[]): number => {//arrow function with rest parameters(numbers) and return type number(Number)
    const total = numbers.reduce((acc, curr) => acc + curr, 0);
    return total / numbers.length;
}
const average = calculateAverage(10, 20, 30, 40, 50);
console.log(`Average of 10, 20, 30, 40, 50 is: ${average}`);

// Output: Average of 10, 20, 30, 40, 50 is: 30
console.log("-------------------");

// Example 3: Arrow function combining fixed and rest parameters
let buildFullName = (firstName: string, lastName: string, ...middleNames: string[]): string => {//arrow function with fixed parameters(firstName,lastName) and rest parameters(middleNames) and return type string(String)
    const fullName = [firstName, ...middleNames, lastName].join(' ');
    return fullName;
}
const fullName = buildFullName("John", "Doe", "Michael", "Andrew");
console.log(`Full Name: ${fullName}`);
// Output: Full Name: John Michael Andrew Doe

console.log("-------------------");

// Example 4: Arrow function with implicit return
console.log("Implicit return in Arrow Function Demo:");
let square = (x: number): number => x * x;//arrow function with one parameter(x) and return type number(Number) with implicit return
console.log(`Square of 5 is: ${square(5)}`);
// Output: Square of 5 is: 25
console.log("-------------------");

// Example 5: Arrow function with single parameter (no parentheses needed)
console.log("Single parameter in Arrow Function Demo:");
let greetPerson = name => {//arrow function with single parameter(name) and no return type(void)
    console.log(`Hello, ${name}!`);//Output: Hello, Alice!
}
greetPerson("Alice");
console.log("-------------------");
// Example 6: Arrow function used as a callback
console.log("Arrow Function as Callback Demo:");
let numbers = [1, 2, 3, 4, 5];
let doubledNumbers = numbers.map(num => num * 2);//using arrow function as a callback to double each number in the array
console.log(`Doubled Numbers: ${doubledNumbers}`);
// Output: Doubled Numbers: 2,4,6,8,10
console.log("-------------------");

// Example 7: Arrow function with no parameters and return type string
console.log("No parameters with return type in Arrow Function Demo:");
let getMessage = (): string => {//arrow function with no parameters and return type string(String)
    return "Hello from Arrow Function!";
}
console.log(getMessage());  
// Output: Hello from Arrow Function!
console.log("-------------------");

// Example 8: Arrow function with rest parameters to find the minimum number
console.log("Find Minimum in Arrow Function Demo:");
let findMin = (...numbers: number[]): number => {//arrow function with rest parameters(numbers) and return type number(Number)
    return Math.min(...numbers);//using Math.min to find the minimum number in the array
}
console.log(`Minimum number among 15, 3, 22, 7 is: ${findMin(15, 3, 22, 7)}`);
//calling the arrow function using the variable and logging the return value //Output: Minimum number among 15, 3, 22, 7 is: 3
console.log("-------------------");

// Example 9: Arrow function to filter even numbers from an array
console.log("Filter Even Numbers in Arrow Function Demo:");
let filterEvenNumbers = (nums: number[]): number[] => {//arrow function with one parameter(nums) and return type number[] (array of numbers)
    return nums.filter(num => num % 2 === 0);//using filter method to get even numbers from the array
}
console.log(`Even Numbers: ${filterEvenNumbers([1, 2, 3, 4, 5, 6])}`);
// Output: Even Numbers: 2,4,6
console.log("-------------------");

// Example 10: Arrow function to convert an array of strings to uppercase
console.log("Convert to Uppercase in Arrow Function Demo:");
let convertToUppercase = (strings: string[]): string[] => {//arrow function with one parameter(strings) and return type string[] (array of strings)
    return strings.map(str => str.toUpperCase());//using map method to convert each string to uppercase
}
console.log(`Uppercase Strings: ${convertToUppercase(["apple", "banana", "cherry"])}`); 
// Output: Uppercase Strings: APPLE,BANANA,CHERRY
console.log("-------------------");

// Example 11: Arrow function to check if all numbers in an array are positive
console.log("Check All Positive in Arrow Function Demo:");
let areAllPositive = (nums: number[]): boolean => {//arrow function with one parameter(nums) and return type boolean(Boolean)
    return nums.every(num => num > 0);//using every method to check if all numbers are positive
}
console.log(`Are all numbers positive? ${areAllPositive([1, 2, 3, 4, 5])}`);
// Output: Are all numbers positive? true
console.log("-------------------");

// Example 12: Arrow function to flatten a nested array
console.log("Flatten Nested Array in Arrow Function Demo:");
let flattenArray = (nestedArray: any[]): any[] => {//arrow function with one parameter(nestedArray) and return type any[] (array of any type)
    return nestedArray.flat();//using flat method to flatten the nested array
}
console.log(`Flattened Array: ${flattenArray([1, [2, 3], [4, [5]]])}`);

// Output: Flattened Array: 1,2,3,4,5
console.log("-------------------");

// Example 13: Arrow function to create a greeting message
console.log("Create Greeting Message in Arrow Function Demo:");
let createGreeting = (name: string, age: number): string => {//arrow function with two parameters(name,age) and return type string(String)
    return `Hello, my name is ${name} and I am ${age} years old.`;//using template literals to create the greeting message
}   
console.log(createGreeting("Bob", 30));
// Output: Hello, my name is Bob and I am 30 years old.
console.log("-------------------");
// Example 14: Arrow function to calculate the factorial of a number
console.log("Calculate Factorial in Arrow Function Demo:");
let factorial = (n: number): number => {//arrow function with one parameter(n) and return type number(Number)
    if (n === 0 || n === 1) {       
        return 1;
    }
    return n * factorial(n - 1);//recursive call to calculate factorial
}
console.log(`Factorial of 5 is: ${factorial(5)}`);
// Output: Factorial of 5 is: 120
console.log("-------------------");

// Example 15: Arrow function to merge two arrays
console.log("Merge Two Arrays in Arrow Function Demo:");
let mergeArrays = <T>(arr1: T[], arr2: T[]): T[] => {//generic arrow function with two parameters(arr1,arr2) and return type T[] (array of type T)
    return [...arr1, ...arr2];//using spread operator to merge two arrays
}   
console.log(`Merged Array: ${mergeArrays<number>([1, 2, 3], [4, 5, 6])}`);
// Output: Merged Array: 1,2,3,4,5,6
console.log("-------------------");

// Example 16: Arrow function to count the occurrences of a specific element in an array
console.log("Count Occurrences in Arrow Function Demo:");
let countOccurrences = <T>(arr: T[], element: T): number => {//generic arrow function with two parameters(arr,element) and return type number(Number)
    return arr.filter(item => item === element).length;//using filter method to count occurrences of the element in the array
}
console.log(`Occurrences of 2: ${countOccurrences<number>([1, 2, 3, 2, 4, 2], 2)}`);
// Output: Occurrences of 2: 3
console.log("-------------------");

// Example 17: Arrow function to reverse a string
console.log("Reverse String in Arrow Function Demo:");
let reverseString = (str: string): string => {//arrow function with one parameter(str) and return type string(String)
    return str.split('').reverse().join('');//using split, reverse, and join methods to reverse the string
}
console.log(`Reversed String: ${reverseString("TypeScript")}`);
// Output: Reversed String: tpircSepyT
console.log("-------------------");



