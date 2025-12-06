//named functions meaning functions with specific names
//Syntax:
// function functionName(parameters): returnType 
//     // function body
//     return value;
// }
// explain Syntax:
// Here, function is a keyword to declare a function, functionName is the name of the function, parameters are the inputs to the function (can be zero or more), returnType specifies the type of value the function will return, and the function body contains the code that defines what the function does.


console.log("Named Function Demo:");
console.log("-------------------");

function greet(): void {
    console.log("Hello, welcome to TypeScript named functions!");//function with no parameters and no return type (void)//Output: Hello, welcome to TypeScript named functions!
}
greet();

function add(a: number, b: number): number {
    return a + b;
}
const sum = add(5, 10);
console.log(`Sum of 5 and 10 is: ${sum}`);


// Example with parameters and return type

function multiply(x: number, y: number): number{//function with two parameters(x,y) and return type number(Number)
    return x * y;
}
const product = multiply(4, 6);
console.log(`Product of 4 and 6 is: ${product}`);//storing the return value of the function call in a variable and then logging it //Output: Product of 4 and 6 is: 24
console.log('product:', multiply(4, 6)); //directly logging the return value of the function call //Output: product: 24
console.log("-------------------");

// Example named parameters with rest parameters
// rest parameters allow a function to accept an indefinite number of arguments as an array.
// Syntax: function functionName(...restParameterName: type[]): returnType { // function body }
// EXPLANATION: here ... indicates rest parameters, restParameterName is the name of the parameter, type[] indicates that it is an array of a specific type, and returnType specifies the type of value the function will return.
// Here is an example:
// Function to concatenate multiple strings
function concatenateStrings(...strings: string[]): string {//function with rest parameters(strings) and return type string(String)
    return strings.join(' ');
}
const result = concatenateStrings("TypeScript", "is", "fun!" , "to learn.");
console.log(`Concatenated String: ${result}`);//Output: Concatenated String: TypeScript is fun!
console.log("-------------------");

// Add numbers using rest parameters
function addNumbers(...nums: number[]): number {//function with rest parameters(nums) and return type number(Number)
    return nums.reduce((acc, curr) => acc + curr, 0);//using reduce method to sum up all numbers in the array//acc is accumulator, curr is current value
}
const totalSum = addNumbers(1, 2, 3, 4, 5);//passing multiple arguments to the function
console.log(`Total Sum: ${totalSum}`);//Output: Total Sum: 15
console.log("-------------------");

//example 2 with rest parameters
function calculateAverage(...numbers: number[]): number {//function with rest parameters(numbers) and return type number(Number)
    const total = numbers.reduce((acc, curr) => acc + curr, 0);
    return total / numbers.length;
}
const average = calculateAverage(10, 20, 30, 40, 50);
console.log(`Average: ${average}`);//Output: Average: 30
console.log("-------------------");

//example combining fixed and rest parameters
function buildFullName(firstName: string, lastName: string, ...middleNames: string[]): string {//function with fixed parameters(firstName,lastName) and rest parameters(middleNames) and return type string(String)
    const fullName = [firstName, ...middleNames, lastName].join(' ');
    return fullName;
}   
const fullName = buildFullName("John", "Doe", "Michael", "Smith");//passing fixed and rest arguments to the function
console.log(`Full Name: ${fullName}`);//Output: Full Name: John Michael Smith Doe
console.log("-------------------");

//Example with numbers and strings
function displayValues(id: number, ...values: string[]): string {//function with fixed parameter(id) and rest parameters(values) and return type string(String)
    return `ID: ${id}, Values: ${values.join(', ')}`;
}
const displayResult = displayValues(101, "Apple", "Banana", "Cherry");//passing fixed and rest arguments to the function
console.log(displayResult);//Output: ID: 101, Values: Apple, Banana, Cherry
console.log("-------------------");

// Example named function with multiple types of parameters
function createProfile(username: string, age: number = 18, ...interests: string[]): string {//function with fixed parameter(username), default parameter(age), rest parameters(interests) and return type string(String)
    return `Username: ${username}, Age: ${age}, Interests: ${interests.join(', ')}`;
}
const profile = createProfile("tech_guru", 25, "Coding", "Gaming", "Reading");//passing fixed, default and rest arguments to the function
console.log(profile);//Output: Username: tech_guru, Age: 25, Interests: Coding, Gaming, Reading
console.log("-------------------");

//example named parameters with rest parameters - multiple types

function findElements(...elements: (number | string)[]): number {//function with rest parameters(elements) of multiple types(number|string) and return type string(String
    return elements.length;
}
console.log(`Total Elements: ${findElements(1, "two", 3, "four", 5)}`);//Output: Total Elements: 5
console.log(`Total Elements: ${findElements("apple", "banana", "cherry")}`);//Output: Total Elements: 3
console.log(`Total Elements: ${findElements(10, 20, 30, 40)}`);//Output: Total Elements: 4
console.log(`Total Elements: ${findElements()}`);//Output: Total Elements: 0
console.log("-------------------");

// Example named function with optional parameters
// Optional parameters allow named functions to have parameters that may or may not be provided during the function call.
// Syntax: function functionName(parameterName?: type): returnType { // function body }
// Here is an example:
function displayMessage(message: string, prefix?: string): string {//function with optional parameter(prefix) and return type string(String)
    if (prefix) {
        return `${prefix}: ${message}`;
    }
    return message;
}
console.log(displayMessage("This is a test message.", "Info"));//Output: Info: This is a test message.//passing both arguments message and prefix to the function
console.log(displayMessage("This is another test message."));//Output: This is another test message.//passing only message argument to the function, prefix is undefined
console.log("-------------------");

// Example named function with default parameters
// Default parameters allow named functions to have default values for parameters if no value or undefined is passed during the function call.
// Syntax: function functionName(parameterName: type = defaultValue): returnType { // function body }
// Here is an example:
function greetUser(name: string = "Guest"): string {//function with default parameter(name) and return type string(String)
    return `Hello, ${name}! Welcome to TypeScript.`;
}
console.log(greetUser("Alice"));//Output: Hello, Alice! Welcome to TypeScript.//passing argument "Alice" to the function
console.log(greetUser());//Output: Hello, Guest! Welcome to TypeScript.//passing no argument to the function, so default value "Guest" is used
console.log("-------------------");

// Example 2 with default parameters
function calculatePower(base: number, exponent: number = 2): number {//function with default parameter(exponent) and return type number(Number)
    return Math.pow(base, exponent);
}
console.log(`2 to the power of 3 is: ${calculatePower(2, 3)}`);//Output: 2 to the power of 3 is: 8//passing both arguments 2 and 3 to the function
console.log(`5 squared is: ${calculatePower(5)}`);//Output: 5 squared is: 25//passing only the base argument 5, so default exponent 2 is used   
console.log("-------------------");

//example additional
function displayInfo(name: string, age: number = 18, country: string = "USA"): string {//function with multiple default parameters(age,country) and return type string(String)
    return `Name: ${name}, Age: ${age}, Country: ${country}`;
}
console.log(displayInfo("Bob", 25, "Canada"));//Output: Name: Bob, Age: 25, Country: Canada//passing all arguments
console.log(displayInfo("Eve", 30));
//Output: Name: Eve, Age: 30, Country: USA//passing name and age, default country is used
console.log(displayInfo("Charlie"));
//Output: Name: Charlie, Age: 18, Country: USA//passing only name, default age and country are used
console.log("-------------------");

// Example named function with optional parameters
// Optional parameters allow named functions to have parameters that may or may not be provided during the function call.
// Syntax: function functionName(parameterName?: type): returnType { // function body }
// End of Named Functions Demo
console.log("End of Named Functions Demo");