"use strict";
//increment and decrement operators
//increment operator(++) increases the value of a variable by 1
//decrement operator(--) decreases the value of a variable by 1
console.log("Increment and Decrement Operators Demo:");
console.log("-------------------------------------");
let a = 5;
a = a + 1; // Equivalent to a = a + 1
console.log(`Initial value of a: ${a}`); // Output: Initial value of a: 6
a++; // Increment a by 1 //postfix increment means the current value is used in expression, then incremented // a becomes 7 after this line
let b = a++;
console.log(`Value of b after a++: ${b}`); // Output: Value of b after a++: 6 // b gets the value of a before increment
console.log(`Value of a after increment (a++): ${a}`); // Output: Value of a after increment (a++): 7
++a; // Increment a by 1 //prefix increment means the value is incremented first, then used in expression // a becomes 8 before this line
let c = ++a;
console.log(`Value of c after ++a: ${c}`); // Output: Value of c after ++a: 8 // c gets the value of a after increment
console.log(`Value of a after increment (++a): ${a}`); // Output: Value of a after increment (++a): 8
a--; // Decrement a by 1 //postfix decrement means the current value is used in expression, then decremented // a becomes 7 after this line
let d = a--;
console.log(`Value of d after a--: ${d}`); // Output: Value of d after a--: 8 // d gets the value of a before decrement
console.log(`Value of a after decrement (a--): ${a}`); // Output: Value of a after decrement (a--): 7
--a; // Decrement a by 1 //prefix decrement means the value is decremented first, then used in expression // a becomes 6 before this line
let e = --a;
console.log(`Value of e after --a: ${e}`); // Output: Value of e after --a: 6 // e gets the value of a after decrement
console.log(`Value of a after decrement (--a): ${a}`); // Output: Value of a after decrement (--a): 6
//# sourceMappingURL=operators2.js.map