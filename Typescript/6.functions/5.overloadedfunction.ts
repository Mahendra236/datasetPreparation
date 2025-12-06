//over loaded function: A function that can have multiple signatures (different sets of parameters and return types) but shares a single implementation.
// Syntax:
// function functionName(parameter1: type1, parameter2: type2): returnType;
// function functionName(parameter1: type3): returnType;
// function functionName(...): ... {
//     // function body
// }
// Here is an example:
console.log("Overloaded Function Demo:");
console.log("-------------------");

// Example 1: Detailed implementation with explicit type checking
function combine(a: number, b: number): number;
function combine(a: string, b: string): string;
function combine(a: string, b: number): string;
function combine(a: number, b: string): string;
function combine(a: any, b: any): any {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b; // If both parameters are numbers, return their sum
    } else if (typeof a === 'string' && typeof b === 'string') {
        return a + b; // If both parameters are strings, return their concatenation
    } else if (typeof a === 'string' && typeof b === 'number') {
        return a + b.toString(); // If a is string and b is number, concatenate as string
    } else if (typeof a === 'number' && typeof b === 'string') {
        return a.toString() + b; // If a is number and b is string, concatenate as string
    }
    throw new Error('Invalid parameters');
}
console.log(`Combine numbers 5 and 10: ${combine(5, 10)}`); // Output: Combine numbers 5 and 10: 15
console.log(`Combine strings 'Hello' and ' World': ${combine('Hello', ' World')}`); // Output: Combine strings 'Hello' and ' World': Hello World
console.log(`Combine string 'Age: ' and number 30: ${combine('Age: ', 30)}`); // Output: Combine string 'Age: ' and number 30: Age: 30
console.log(`Combine number 2024 and string ' Year': ${combine(2024, ' Year')}`); // Output: Combine number 2024 and string ' Year': 2024 Year
console.log("-------------------");

// Example 2: Simplified implementation - TypeScript overloads handle type safety
function merge(a: number, b: number): number;
function merge(a: string, b: string): string;
function merge(a: string, b: number): string;
function merge(a: number, b: string): string;
function merge(a: any, b: any): any {
    return a + b; // Simple implementation - overload signatures ensure compile-time type safety
}
console.log(`Merge numbers 100 and 200: ${merge(100, 200)}`); // Output: 300
console.log(`Merge strings 'Type' and 'Script': ${merge('Type', 'Script')}`); // Output: TypeScript
console.log("-------------------")

// Example different parameter types
function getInfo(id:number): string;//overload signature 1
function getInfo(name:string): string;//overload signature 2
function getInfo(value: boolean): string;//overload signature 3
function getInfo(value: number|string|boolean):string {//implementation signature
    if (typeof value === 'number') {
        return `User ID is: ${value}`;
    }
    else if (typeof value === 'string') {
        return `User Name is: ${value}`;
    }
    else if (typeof value === 'boolean') {
        return `Boolean value is: ${value}`;
    }
    throw new Error('Invalid parameter type');
}
console.log(getInfo(101));//calling the function with number parameter //Output: User ID is: 101
console.log(getInfo("Alice"));//calling the function with string parameter //Output: User Name is: Alice
console.log(getInfo(true));//calling the function with boolean parameter //Output: Boolean value is: true
console.log("-------------------");

//Example add numbers
function addNumbers(a: number, b: number): number;
function addNumbers(a: string, b: string): string;
function addNumbers(a: any, b: any): any {
    return a + b;
}
console.log(`Add numbers 20 and 30: ${addNumbers(20, 30)}`); //Output: Add numbers 20 and 30: 50
console.log(`Add strings 'Hello' and ' TypeScript': ${addNumbers('Hello', ' TypeScript')}`);
//Output: Add strings 'Hello' and ' TypeScript': Hello TypeScript
console.log("-------------------");

function add(a: number, b: number): number;
function add(a:number, b:number, c:number): number;

function add(a: number, b: number, c?: number): number {
    if (c !== undefined) {
        return a + b + c; // If three parameters are provided, return their sum
    }       
    return a + b; // If only two parameters are provided, return their sum
}
console.log(`Add 2 numbers 10 and 15: ${add(10, 15)}`); //calling the function with 2 parameters //Output: Add 2 numbers 10 and 15: 25
console.log(`Add 3 numbers 10, 15 and 20: ${add(10, 15, 20)}`); //calling the function with 3 parameters //Output: Add 3 numbers 10, 15 and 20: 45
console.log("-------------------"
)

// Example different number of parameters
function display(a: number): string;//overload signature 1
function display(a: number, b: number): string;//overload signature 2
function display(a: number, b: number, c: number): string;//overload signature 3
function display(...args: number[]): string {//implementation signature
    return `Values are: ${args.join(', ')}`; //joining all parameters into a string however many are passed 
    //args.join(', ') creates a comma-separated string of all numbers in the args array
}
console.log(display(5));//calling the function with 1 parameter //Output: Values are: 5
console.log(display(5, 10));//calling the function with 2 parameters //Output: Values are: 5, 10
console.log(display(5, 10, 15));//calling the function with 3 parameters //Output: Values are: 5, 10, 15
console.log("-------------------");

// Example different return types
function calculateArea(radius: number): number;//overload signature 1
function calculateArea(side: number): string;//overload signature 2
function calculateArea(value: number): number|string {//implementation signature
    if (value > 0 && value <= 100) {
        return Math.PI * value * value; //calculating area of circle
    }
    else {
        return `Area calculation not applicable for side length: ${value}`; //returning string message
    }
}
console.log(`Area of circle with radius 7: ${calculateArea(7)}`); //calling the function with radius parameter //Output: Area of circle with radius 7: 153.93804002589985
console.log(calculateArea(150)); //calling the function with side length parameter //Output: Area calculation not applicable for side length: 150
console.log("-------------------");

function processInput(str: string): string;
function processInput(num: number): number;
function processInput(value: string | number): string | number {
    if (typeof value === 'string') {
        return value.toUpperCase(); // If input is string, return uppercase version
    }
    else if (typeof value === 'number') {
        return value * value; // If input is number, return its square
    }
    throw new Error('Invalid input type');
}
console.log(`Process string 'hello': ${processInput('hello')}`); //Output: Process string 'hello': HELLO
console.log(`Process number 6: ${processInput(6)}`); //Output: Process number 6: 36
console.log("-------------------");

function formatData(data: string): string;
function formatData(data: number): string;
function formatData(data: string | number): string {
    if (typeof data === 'string') {
        return `String Data: ${data}`; // If input is string, format accordingly
    }
    else if (typeof data === 'number') {
        return `Number Data: ${data.toFixed(2)}`; // If input is number, format to 2 decimal places
    }
    throw new Error('Invalid data type');
}
console.log(formatData("TypeScript"));//calling the function with string parameter //Output: String Data: TypeScript
console.log(formatData(123.4567));//calling the function with number parameter //Output: Number Data: 123.46
console.log("-------------------");

