//named function mean function with name
//note the function name should be unique in the program
//NOTE:function should be called to execute the function body
//NOTE:function call should be done after the function declaration
//NOTE:function call is done by using function name followed by parenthesis
//NOTE:function can be called multiple times
//NOTE:function can have parameters and return type

//syntax
function functionName(){
    //function body
    console.log("named function called");
}
functionName(); //function call

//EXAMPLE
function greet(){
    console.log("Hello, welcome to TypeScript functions!");
}

//function call
greet(); // Output: Hello, welcome to TypeScript functions!

//function call again
greet(); // Output: Hello, welcome to TypeScript functions!


//function with parameters and return type
//syntax    
//function functionName(parameter1: type, parameter2: type): returnType{
    //function body
    //return statement
//}



function add(a: number, b: number): number {
    return a + b;
}

// First function call
let sum = add(5, 10);
console.log("Sum:", sum); // Output: Sum: 15

// Second function call
let result = add(20, 30);
console.log("Result:", result); // Output: Result: 50

//Example 3: Named function with Rest Parameters
// rest parameters dont 





