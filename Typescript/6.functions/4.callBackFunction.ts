//call back functions are functions that are passed as arguments to other functions and are invoked inside the outer function to complete a specific task.
//call back functions are commonly used in asynchronous programming, event handling, and functional programming.
//call back functions can be named functions or anonymous functions.
//call back functions allow for higher-order functions, which are functions that can take other functions as arguments or return functions as their result.
//call back functions help in creating modular and reusable code by separating concerns and allowing for customization of behavior.
// Syntax: function outerFunction(callback: (parameters) => returnType): returnType { // function body }
// EXPLANATION: here outerFunction is the name of the outer function, callback is the name of the call back function parameter, (parameters) => returnType defines the signature of the call back function, and returnType specifies the type of value the outer function will return.
// Here is an example:
console.log("Call Back Function Demo:");
console.log("-------------------");

function fetchData(callback: (data: string) => void): void {//outer function with a call back function as parameter
    // Simulating data fetching
    const data = "Sample Data from Server";
    callback(data);//invoking the call back function with the fetched data
}
fetchData(function(data: string): void {//passing an anonymous function as call back function
    console.log(`Data received: ${data}`);//logging the received data
}
);//Output: Data received: Sample Data from Server
console.log("-------------------");

// Example with named function as call back

function greet(message: string, callback: (msg: string) => void){//outer function with a call back function as parameter
   console.log(message);//logging the message       
   callback(message);//invoking the call back function with the message
}
//call back function to show message
function showmessage(message: string){
    console.log(message);
}
greet("Hello, welcome to TypeScript Call Back Functions!", showmessage);//passing named function as call back function
//Output: Hello, welcome to TypeScript Call Back Functions!
console.log("-------------------");

// Example with call back function having return type
function calculate(a: number, b: number, callback: (x: number, y: number) => number): number {//outer function with a call back function as parameter
    return callback(a, b);//invoking the call back function with parameters a and b and returning the result
}
const result = calculate(10, 20, function(x: number, y: number): number {//passing an anonymous function as call back function
    return x + y;//returning the sum of x and y
});
console.log(`Result of calculation: ${result}`);//logging the result
//Output: Result of calculation: 30
console.log("-------------------");

// Example display Result using call back function

function sum(a: number, b: number, callback: (result: number) => void): void {
    const result = a + b;//calculating the sum of a and b
    callback(result);//invoking the call back function with the result
}
function displayResult(result: number): void {//function to display the result
    console.log(`The final result is: ${result}`);//logging the final result
}

sum(10, 20, displayResult);//passing named function as call back function to display the result