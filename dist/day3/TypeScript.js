"use strict";
// typescript is a superset of javascript that adds static types. It allows you to declare variable types explicitly, enabling type checking at compile time.
let num = 42; // number type
let str = "Hello, TypeScript!"; // string type
let isActive = true; // boolean type   
console.log(`Number: ${num}, String: ${str}, Boolean: ${isActive}`); // Output the variables
// You can also use type inference, where TypeScript infers the type based on the assigned value.
let inferredNum = 100; // inferred as number
let inferredStr = "TypeScript is great!"; // inferred as string
console.log(`Inferred Number: ${inferredNum}, Inferred String: ${inferredStr}`);
let result = "20" + 29; // string concatenation due to type coercion
console.log(result); // Output: "2029"
// To perform numeric addition, ensure both operands are of type number
let num1 = "20";
let num2 = 29;
let result2 = Number(num1) + num2; // Convert num1 to number before addition
console.log(result2); // Output: 49
//# sourceMappingURL=TypeScript.js.map