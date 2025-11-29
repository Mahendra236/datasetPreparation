// var, let, const used to declare variables in TypeScript

// Syntax for variable declaration and initialization
//Syntex: keyword variableName: dataType = value;

// Example: Using 'var' to declare a variable (not recommended in modern TypeScript)
/*var count= 5;
console.log("Count is: " + count);*/


//var vs let vs const
// 'var' has function scope and can be redeclared and updated
/*
1. scope of var
2. Declaration/Value Assignment
3. Redeclaration
4. Re-declaration/re-assignment
5. Hoisting
*/

//Var: cant use in Modern TypeScript due to its function scope and hoisting issues and leasds to unexpected bugs
//let: use to declare a variable (recommended for variables that will change)
//Const: use to declare a constant variable (recommended for variables that won't change)

//Scope meaning: where the variable is accessible
// Example: Using 'let' to declare a variable
// type of scopes: block scope(let & const), function scope(var), global scope

// var is function scoped

function varScopeDemo() {
    if (true) {
        var message: string = "Hello from var!";
        var message1: string = "Hello from var again!";
        console.log(message); // Accessible here due to function scope
    }
    console.log(message1); // Accessible here due to function scope
}

varScopeDemo();


// Example: Using 'let and Const' to declare a variable

function letConstScopeDemo() {
    if (true) {
        let greet: string = "Hello from let!";
        const greeting: string = "Hello from const!";
        console.log(greet); // Accessible here
        console.log(greeting); // Accessible here
    }
    //console.log(greet); // Error: greet is not defined (block scope) - cannot access outside the block
    //console.log(greeting); // Error: greeting is not defined (block scope) - cannot access outside the block
}
letConstScopeDemo();

//example

function scopeDiffDemo() {
    if (true) {
      var x=10;  // function scoped
         let y=20;   // block scoped
            const z=30; // block scoped
        console.log("Inside block: x =", x); // Accessible
        console.log("Inside block: y =", y); // Accessible
        console.log("Inside block: z =", z); // Accessible
    }   
    console.log("Outside block: x =", x); // Accessible due to function scope
    //console.log("Outside block: y =", y); // Error: y is not defined (block scope) because y is block scoped
    //console.log("Outside block: z =", z); // Error: z is not defined (block scope) because z is block scoped
}   
scopeDiffDemo();

// Example: declaration and value assignment

//Example 1: var can be declared without initialization
var age: number;
age = 10;
console.log("Age is: " + age);

//Example 2: let can be declared without initialization
let score: number;
score = 95;
console.log("Score is: " + score);

//Example 3: const must be initialized at the time of declaration
const pi: number = 3.14;
console.log("Value of pi is: " + pi);

// Example: Redeclaration meaning declaring the same variable again 

// Example 1: var can be redeclared
var city: string = "New York";
var city: string = "Los Angeles";
console.log("City is: " + city);

// Example 2: let cannot be redeclared
let country: string = "USA";
//let country: string = "Canada"; // Error: Cannot redeclare block-scoped variable 'country'
console.log("Country is: " + country);
// Example 3: const cannot be redeclared
const language: string = "TypeScript";
//const language: string = "JavaScript"; // Error: Cannot redeclare block-scoped variable 'language'
console.log("Language is: " + language);    

// Example: Re-assignment meaning changing value of variable 
// Example 1: var can be re-assigned
var temperature: number = 25;
temperature = 30;   
console.log("Temperature is: " + temperature);

// Example 2: let can be re-assigned
let humidity: number = 60;
humidity = 70;   
console.log("Humidity is: " + humidity);

// Example 3: const cannot be re-assigned
const gravity: number = 9.8;    
//gravity = 10.0; // Error: Cannot assign to 'gravity' because it is a constant
console.log("Gravity is: " + gravity);

// Example: Hoisting meaning: moving declaration to the top of the scope
// Example 1: var is hoisted
//console.log("Value of score before declaration: " + scoreVar); // Output: undefined // variable not initialized yet
var scoreVar: number = 85;
console.log("Value of score after declaration: " + scoreVar); // Output: 85     

// Example 2: let is not hoisted
//console.log("Value of level before declaration: " + level); // Error: Cannot access 'level' before initialization
let level: number = 5;
console.log("Value of level after declaration: " + level); // Output: 5 

// Example 3: const is not hoisted
//console.log("Value of constant before declaration: " + constantValue); // Error: Cannot access 'constantValue' before initialization
const constantValue: number = 100;
console.log("Value of constant after declaration: " + constantValue); // Output: 100    
