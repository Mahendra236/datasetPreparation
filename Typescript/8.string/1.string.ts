//string is a sequence of characters used to represent text.
//In TypeScript, strings are enclosed in single quotes (' '), double quotes (" "), or backticks (` `) for template literals.
//single quotes and double quotes are used for regular strings, while backticks allow for multi-line strings and embedding expressions using ${}.
console.log("String Demo:");
console.log("-------------------");

let singleQuoteStr: string = 'Hello, World!';//string using single quotes
let doubleQuoteStr: string = "TypeScript is awesome!";
let templateLiteralStr: string = `This is a template literal.`;//string using backticks
console.log("Single Quote String:", singleQuoteStr);
console.log("Double Quote String:", doubleQuoteStr);
console.log("Template Literal String:", templateLiteralStr);
console.log("-------------------");

let num:number = 42;
console.log(`The answer to life, the universe, and everything is ${num}.`);//using template literal to embed expression
console.log("-------------------");

// ` `  allow number of features like multi-line strings and expression embedding
let multiLineStr: string = `This is a multi-line string.
It spans multiple lines.`;
console.log("Multi-line String using backticks:");
console.log(multiLineStr);
console.log("-------------------");

// Embedding expressions using ${}
let a: number = 5;
let b: number = 10;
let sumStr: string = `The sum of ${a} and ${b} is ${a + b}.`;
console.log("Embedding Expressions in Template Literals:");
console.log(sumStr);
console.log("-------------------");

//string methods types are used to manipulate and perform operations on strings.
// Here are some commonly used string methods in TypeScript:
let sampleStr: string = "  TypeScript String Methods  ";
console.log("Original String:", `"${sampleStr}"`);//Output: "  TypeScript String Methods  "
console.log("Length of String:", sampleStr.length);//Output:  thirty
console.log("Trimmed String:", `"${sampleStr.trim()}"`);//trim() removes whitespace from both ends of a string
//Output: "TypeScript String Methods"
console.log("Uppercase String:", sampleStr.toUpperCase());//toUpperCase() converts string to uppercase
//Output: "  TYPESCRIPT STRING METHODS  "
console.log("Lowercase String:", sampleStr.toLowerCase());//toLowerCase() converts string to lowercase
//Output: "  typescript string methods  "
console.log("Index of 'String':", sampleStr.indexOf("String"));//indexOf() returns the index of the first occurrence of a substring
//Output: 13
console.log("Substring (0, 10):", sampleStr.substring(0, 10));//substring() extracts characters from index 0 to 10
//Output: "  TypeScri"
console.log("Slice (2, 12):", sampleStr.slice(2, 12));//slice() extracts a section of a string and returns it as a new string
//Output: "TypeScript"
console.log("Replace 'String' with 'Methods':", sampleStr.replace("String", "Methods"));//replace() replaces occurrences of a substring with a new substring
//Output: "  TypeScript Methods Methods  "
console.log("Includes 'Script':", sampleStr.includes("Script"));//includes() checks if a substring is present in the string, returns true or false
//Output: true
console.log("Split by space:", sampleStr.trim().split(" "));//split() splits a string into an array of substrings based on a specified separator
//Output: [ 'TypeScript', 'String', 'Methods' ]
console.log("-------------------");

// Example: Function to demonstrate string methods
function demonstrateStringMethods(str: string): void {
    console.log("Demonstrating string methods on:", `"${str}"`);
    console.log("Length:", str.length);
    console.log("Trimmed:", `"${str.trim()}"`);
    console.log("Uppercase:", str.toUpperCase());
    console.log("Lowercase:", str.toLowerCase());
    console.log("Index of 'demo':", str.indexOf("demo"));
    console.log("Substring (0, 5):", str.substring(0, 5));
    console.log("Slice (2, 8):", str.slice(2, 8));
    console.log("Replace 'demo' with 'example':", str.replace("demo", "example"));
    console.log("Includes 'string':", str.includes("string"));
    console.log("Split by space:", str.trim().split(" "));
    console.log("-------------------");
}
demonstrateStringMethods("  This is a demo string for TypeScript methods.  ");

//concept of immutability in strings
//immutability means that once a string is created, it cannot be changed.
let immutableStr: string = "Immutable String";
let modifiedStr = immutableStr.replace("Immutable", "Mutable");//creating a new string by replacing part of the original string
console.log("Original String (immutable):", immutableStr);//Output: "Immutable String"
console.log("Modified String (new string):", modifiedStr);//Output: "Mutable String"
//The original string remains unchanged, demonstrating the immutability of strings in TypeScript.
console.log("-------------------");

num
// End of String Demo

// This file demonstrates various string features and methods in TypeScript.
// It includes examples of single and double quotes, template literals, multi-line strings, expression embedding, and common string methods.
// This file serves as a guide for understanding how to work with strings in TypeScript.
