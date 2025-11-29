//types of data types in typescript

/* 
1)premitive data types
  a) number b) string c) boolean d) null e) undefined f) symbol g) bigint h)any i) void j)unknown k)union types etc
2)non-premitive data types
  a) arrays b) objects c) functions d) tuples e) enums  f) classes g) interfaces h)touples etc
*/

// difference between premitive and non-premitive data types
// premitive data types are basic types that hold single values, while non-premitive data types can hold multiple values and more complex structures.

// 1) Premitive data types
// a) Number
let age: number = 25; // number
let price=22.15; // type inference as number
let big=9007199254741991n; // bigint
console.log(typeof age); // Output: number
console.log(typeof price);  // Output: number
console.log(typeof big);  // Output: bigint

console.log(`age: ${age}, price: ${price}, big: ${big}`);// Output: age: 25, price: 22.15, big: 9007199254741991

// b) String representing text data
//type of string declaration 1. using single quotes ('mahi') 2. double quotes("mahi") 3. backticks(`mahi`)

let firstName: string = "John"; // double quotes
let lastName: string= 'Doe'; // type inference as string
let fullName: string = `My full name is ,${firstName} ${lastName}`; // backticks for template literals
console.log(typeof firstName); // Output: string
console.log(`Full Name: ${fullName}`); // Output: Full Name: My full name is ,John Doe

// c) Boolean representing true/false values
let isActive: boolean = true; // boolean
let isCompleted= false; // type inference as boolean
console.log(typeof isActive); // Output: boolean
console.log(`isActive: ${isActive}, isCompleted: ${isCompleted}`); // Output: isActive: true, isCompleted: false

// d) Null representing intentional absence of any object value
let emptyValue: null = null; // null
console.log(typeof emptyValue); // Output: object (this is a known quirk in JavaScript/TypeScript)
console.log(`emptyValue: ${emptyValue}`); // Output: emptyValue: null

// e) Undefined representing uninitialized variable
let notAssigned: undefined = undefined; // undefined
let uninitialized; // type inference as undefined
console.log(typeof notAssigned); // Output: undefined
console.log(`notAssigned: ${notAssigned}, uninitialized: ${uninitialized}`); // Output: notAssigned: undefined, uninitialized: undefined

// any type can hold any type of value
let randomValue: any = 10; // initially a number // type is any
randomValue = "Now I'm a string"; // now a string // type changes dynamically // not type-safe // should be avoided in favor of specific types
randomValue = true; // now a boolean
console.log(`randomValue (number): ${randomValue}`);

//union types allow variable to hold multiple types meaning a variable can be of type number or string
let multiType: number | string |boolean; // union type// can hold number or string or boolean // type-safe // better than any // flexible // useful in certain scenarios 
multiType = 100; // assign number
console.log(`multiType as number: ${multiType}`);// Output: multiType as number: 100
multiType = "Now I'm a string"; // assign string
console.log(`multiType as string: ${multiType}`);// Output: multiType as string: Now I'm a string
multiType = false; // assign boolean
console.log(`multiType as boolean: ${multiType}`);// Output: multiType as boolean: false

// void type represents absence of any type, typically used as return type of functions that do not return a value
function show(): void {
    console.log("This function returns nothing"); // Output: This function returns nothing // no return statement // void type // indicates no value is returned
}
show(); // Output: This function returns nothing

function sum(a: number, b: number){
    console.log(`Sum is: ${a + b}`); // Output: Sum is: 30 // sum of a and b // return type is void 
}

sum(10,20); // calling function

function sum1(a: number, b: number){
    return(`Sum is: ${a + b}`); // Output: Sum is: 30 // sum of a and b // return type is string inferred // since we are returning a string
}

let total=sum(10,20); // calling function
console.log(total); // Output: undefined // since sum function has void return type


