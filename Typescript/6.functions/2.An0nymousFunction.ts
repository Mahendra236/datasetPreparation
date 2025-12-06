//Anonymoud functions are functions that are defined without a name. They are often used as arguments to other functions or assigned to variables.
// Syntax: (parameters) => { // function body }
// Here is an example:
console.log("-------------------"); 

(function():string{//anonymous function with no parameters and return type string(String)
    return "Hello from Anonymous Function!";
})();//Immediately Invoked Function Expression(IIFE) to call the anonymous function immediately after its definition
//Output: Hello from Anonymous Function!

// Storing the return value of the anonymous function in a variable and then logging it
const message = (function():string{//anonymous function with no parameters and return type string(String)
    return "Hello from Anonymous Function stored in a variable!";
})();
console.log(message);//Output: Hello from Anonymous Function stored in a variable!
console.log("-------------------");

let msg = function():string{//anonymous function assigned to a variable with no parameters and return type string(String)
    return "Hello from Anonymous Function assigned to a variable!";
}
console.log(msg());//calling the anonymous function using the variable and logging the return value //Output: Hello from Anonymous Function assigned to a variable!
console.log("-------------------");

//Example with parameters and return type
console.log("parameters and return type in Anonymous Function Demo:");
let sum = function(a: number, b: number): number{//anonymous function assigned to a variable with two parameters(a,b) and return type number(Number)
    return a + b;
}
console.log(`Sum of 7 and 8 is: ${sum(7, 8)}`);//calling the anonymous function using the variable and logging the return value //Output: Sum of 7 and 8 is: 15
console.log("-------------------");

// Example with rest parameters
console.log("rest parameters in Anonymous Function Demo:");
let multiply = function(...nums: number[]): number {//anonymous function assigned to a variable with rest parameters(nums) and return type number(Number)
    return nums.reduce((acc, curr) => acc * curr, 1);//using reduce method to multiply all numbers in the array//acc is accumulator, curr is current value
}
console.log(`Product of 2, 3, 4 is: ${multiply(2, 3, 4)}`);//calling the anonymous function using the variable and logging the return value //Output: Product of 2, 3, 4 is: 24
console.log("-------------------");

// Example 2 with rest parameters
// Function to find the maximum number among given numbers
console.log("Find Maximum in Anonymous Function Demo:");
let findMax = function(...numbers: number[]): number {//anonymous function assigned to a variable with rest parameters(numbers) and return type number(Number)
    return Math.max(...numbers);//using Math.max to find the maximum number in the array
}
console.log(`Maximum number among 10, 25, 5, 40 is: ${findMax(10, 25, 5, 40)}`);//calling the anonymous function using the variable and logging the return value //Output: Maximum number among 10, 25, 5, 40 is: 40
console.log("-------------------");





