// Array with functions in TypeScript
// Functions can be stored in arrays and invoked as needed.
// This is useful for scenarios where you want to maintain a list of operations or callbacks.
// Syntax: let arrayName: Array< (parameters) => returnType > = [ function1, function2, ... ];
// Here is an example:
console.log("Array Function Demo:");
console.log("-------------------");

// Function to search for an element in an array
function searchElement(arr: string[], target: string): boolean {//function to search for an element in an array
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return true;
        }
    }
    return false;
}

let arr: string[] = ["Alice", "Bob", "Charlie"];//array of strings
let found = searchElement(arr, "Bob");//calling the function to search for "Bob" in the array
console.log(`Found "Bob" in array: ${found}`);//Output: Found "Bob" in array: true
console.log("not found case:");
found = searchElement(arr, "David");//calling the function to search for "David" in the array
console.log(`Found "David" in array: ${found}`);//Output: Found "David" in array: false
console.log("-------------------");

// function takes an array and returns an array of functions
function capitalWords(arr: string[]):  string[] {//function with parameter(arr) of type string array and return type array of functions
    for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i].toUpperCase();//converting each string in the array to uppercase
    }
    return arr;
}

let words: string[] = ["hello", "world", "typescript"];
let capitalizedWords = capitalWords(words);//calling the function to capitalize words in the array
console.log("Capitalized Words:", capitalizedWords);//Output: Capitalized Words: [ 'HELLO', 'WORLD', 'TYPESCRIPT' ]
console.log("-------------------");

// Example: Array of functions
type MathOperation = (a: number, b: number) => number;

const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;
const multiply: MathOperation = (a, b) => a * b;
const divide: MathOperation = (a, b) => a / b;

let operations: MathOperation[] = [add, subtract, multiply, divide];
let num1 = 10, num2 = 5;

console.log("Applying array of functions:");
operations.forEach((operation, index) => {
    const operationNames = ["Addition", "Subtraction", "Multiplication", "Division"];
    console.log(`${operationNames[index]}: ${operation(num1, num2)}`);
});
console.log("-------------------");

// Example: Built-in array methods - map()
let numbers: number[] = [1, 2, 3, 4, 5];
let squared = numbers.map((num) => num * num);//map function to square each number
console.log("Original array:", numbers);
console.log("Squared array:", squared);//Output: [1, 4, 9, 16, 25]
console.log("-------------------");

// Example: Built-in array methods - filter()
let ages: number[] = [12, 18, 25, 30, 15, 22];
let adults = ages.filter((age) => age >= 18);//filter function to get ages >= 18
console.log("All ages:", ages);
console.log("Adults (>= 18):", adults);//Output: [18, 25, 30, 22]
console.log("-------------------");

// Example: Built-in array methods - reduce()
let values: number[] = [10, 20, 30, 40, 50];
let sum = values.reduce((acc, val) => acc + val, 0);//reduce function to sum all values
console.log("Values:", values);
console.log("Sum of values:", sum);//Output: 150
console.log("-------------------");

// Example: Built-in array methods - forEach()
let fruits: string[] = ["Apple", "Banana", "Cherry"];
console.log("Iterating with forEach:");
fruits.forEach((fruit, index) => {
    console.log(`${index + 1}. ${fruit}`);
});
console.log("-------------------");

// Example: Built-in array methods - find()
let students: string[] = ["Alice", "Bob", "Charlie", "David"];
let student = students.find((s) => s.startsWith("C"));//find first student whose name starts with 'C'
console.log("Students:", students);
console.log("First student starting with 'C':", student);//Output: Charlie
console.log("-------------------");

// Example: Built-in array methods - some() and every()
let scores: number[] = [85, 92, 78, 95, 88];
let hasHighScore = scores.some((score) => score >= 90);//check if any score >= 90
let allPassed = scores.every((score) => score >= 60);//check if all scores >= 60
console.log("Scores:", scores);
console.log("Has any score >= 90?", hasHighScore);//Output: true
console.log("Did all students pass (>= 60)?", allPassed);//Output: true
console.log("-------------------");

// Example: Built-in array methods - sort()
let unsorted: number[] = [5, 2, 8, 1, 9];
let sorted = [...unsorted].sort((a, b) => a - b);//sort in ascending order (creating copy to preserve original)
console.log("Unsorted array:", unsorted);
console.log("Sorted array:", sorted);//Output: [1, 2, 5, 8, 9]
console.log("-------------------");

// Example: Built-in array methods - reverse()
let original: string[] = ["first", "second", "third"];
let reversed = [...original].reverse();//reverse the array (creating copy)
console.log("Original:", original);
console.log("Reversed:", reversed);//Output: ['third', 'second', 'first']
console.log("-------------------");

// Example: Built-in array methods - concat()
let arr1: number[] = [1, 2, 3];
let arr2: number[] = [4, 5, 6];
let combined = arr1.concat(arr2);//concatenate two arrays
console.log("Array 1:", arr1);
console.log("Array 2:", arr2);
console.log("Combined:", combined);//Output: [1, 2, 3, 4, 5, 6]
console.log("-------------------");

// Example: Built-in array methods - slice()
let fullArray: number[] = [10, 20, 30, 40, 50];
let sliced = fullArray.slice(1, 4);//slice from index 1 to 4 (excluding 4)
console.log("Full array:", fullArray);
console.log("Sliced (index 1-3):", sliced);//Output: [20, 30, 40]
console.log("-------------------");

// Example: Built-in array methods - splice()
let items: string[] = ["A", "B", "C", "D", "E"];
let removed = items.splice(2, 2, "X", "Y");//remove 2 items from index 2 and insert "X", "Y"
console.log("After splice:", items);//Output: ['A', 'B', 'X', 'Y', 'E']
console.log("Removed items:", removed);//Output: ['C', 'D']
console.log("-------------------");

// Example: Built-in array methods - indexOf() and includes()
let colors: string[] = ["red", "green", "blue", "yellow"];
let index = colors.indexOf("blue");//find index of "blue"
let hasGreen = colors.includes("green");//check if array includes "green"
console.log("Colors:", colors);
console.log("Index of 'blue':", index);//Output: 2
console.log("Includes 'green'?", hasGreen);//Output: true
console.log("-------------------");

// Example: Function returning array
function generateSequence(start: number, end: number): number[] {
    let sequence: number[] = [];
    for (let i = start; i <= end; i++) {
        sequence.push(i);
    }
    return sequence;
}

let sequence = generateSequence(1, 10);
console.log("Generated sequence (1-10):", sequence);
console.log("-------------------");

// Example: Function with rest parameters (array)
function calculateAverage(...numbers: number[]): number {
    if (numbers.length === 0) return 0;
    let total = numbers.reduce((sum, num) => sum + num, 0);
    return total / numbers.length;
}

let avg1 = calculateAverage(10, 20, 30, 40, 50);
let avg2 = calculateAverage(5, 15, 25);
console.log("Average of 10, 20, 30, 40, 50:", avg1);//Output: 30
console.log("Average of 5, 15, 25:", avg2);//Output: 15
console.log("-------------------");

// Example: Multidimensional array
let matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

function printMatrix(mat: number[][]): void {
    console.log("Matrix:");
    mat.forEach(row => {
        console.log(row.join(" "));
    });
}

printMatrix(matrix);
console.log("-------------------");

// Example: Array of objects with functions
interface Product {
    name: string;
    price: number;
    getDiscountedPrice: (discount: number) => number;
}

let products: Product[] = [
    {
        name: "Laptop",
        price: 1000,
        getDiscountedPrice: function(discount: number) {
            return this.price - (this.price * discount / 100);
        }
    },
    {
        name: "Mouse",
        price: 50,
        getDiscountedPrice: function(discount: number) {
            return this.price - (this.price * discount / 100);
        }
    }
];

console.log("Products with 10% discount:");
products.forEach(product => {
    console.log(`${product.name}: $${product.price} -> $${product.getDiscountedPrice(10)}`);
});
console.log("-------------------");