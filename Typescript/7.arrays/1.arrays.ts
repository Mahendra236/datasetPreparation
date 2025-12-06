// Arrays in TypeScript are used to store multiple values in a single variable. They can hold elements of the same type or different types, depending on how they are defined.
// Arrays are zero-indexed, meaning the first element is at index 0, the second at index 1, and so on.
// Arrays can be manipulated using various methods such as push, pop, shift, unshift, splice, slice, and more.
//Array are mutable, meaning their elements can be changed after the array is created.
// Array are ordered, meaning the elements have a specific order and can be accessed using their index.
// Arrays can be defined using two syntaxes: the square bracket syntax and the generic array syntax.    
//syntax 1: let arrayName: type[] = [elements]; //example: let numbers: number[] = [1, 2, 3, 4, 5];
//syntax 2: let arrayName: Array<type> = [elements]; //example: let fruits: Array<string> = ["Apple", "Banana", "Cherry"];
console.log("Arrays Demo:");
console.log("-------------------");

//Approch 1: using leteral syntax (type[])
let names: string[] = [];// arry decalration with string type elements

// initializing array with values
/*names[0] = "Sareddy";
names[1] = "Mahendra";
names[2] = "Reddy";*/

names = ["Sareddy", "Mahendra", "Reddy"];// array initialization with values //decalration and initialization in single line
console.log("Names Array:", names);//logging the entire array //Output: Names Array: [ 'Sareddy', 'Mahendra', 'Reddy' ]

//Approch 2: using generic array syntax (Array<type>)
let empNames: Array<string> = [];// array decalration with string type elements
// initializing array with values
empNames = ["John", "Jane", "Doe"];// array initialization with values //decalration and initialization in single line
console.log("Employee Names Array:", empNames);//logging the entire array //Output: Employee Names Array: [ 'John', 'Jane', 'Doe' ]

// number array using leteral syntax
let numbers: number[] = [10, 20, 30, 40, 50];
console.log("Numbers Array:", numbers);//logging the entire array //Output: Numbers Array: [ 10, 20, 30, 40, 50 ]

// boolean array using generic array syntax
let boolArray: Array<boolean> = [true, false, true, false];
console.log("Boolean Array:", boolArray);//logging the entire array //Output: Boolean Array: [ true, false, true, false ]


// mixed type array using generic array syntax
let mixedArray: Array<number | string | boolean> = [1, "Two", true, 4, "Five", false];
console.log("Mixed Type Array:", mixedArray);//logging the entire array //Output: Mixed Type Array: [ 1, 'Two', true, 4, 'Five', false ]

//any type array using leteral syntax
let anyArray: any[] = [1, "Hello", true, { name: "TypeScript" }, [1, 2, 3]];
console.log("Any Type Array:", anyArray);

//any type array using generic array syntax
let anotherAnyArray: Array<any> = [42, "World", false, { language: "TypeScript" }, [4, 5, 6]];
console.log("Another Any Type Array:", anotherAnyArray);
console.log("-------------------");

// Accessing array elements using index
console.log("First Name:", names[0]);//Output: First Name: Sareddy
console.log("Second Employee Name:", empNames[1]);//Output: Second Employee Name: Jane
console.log("Third Number:", numbers[2]);//Output: Third Number: 30
console.log("Fourth Boolean Value:", boolArray[3]);//Output: Fourth Boolean Value: false
console.log("Fifth Mixed Type Value:", mixedArray[4]);//Output: Fifth Mixed Type Value: Five
console.log("-------------------");

//length of arrays
console.log("Length of Names Array:", names.length);//Output: Length of Names Array: 3
console.log("Length of Employee Names Array:", empNames.length);//Output: Length of Employee Names Array: 3
console.log("Length of Numbers Array:", numbers.length);//Output: Length of Numbers Array: 5
console.log("Length of Boolean Array:", boolArray.length);//Output: Length of Boolean Array: 4
console.log("Length of Mixed Type Array:", mixedArray.length);//Output: Length of Mixed Type Array: 6
console.log("-------------------");

// Modifying array elements
names[1] = "Mahesh";//modifying the second element of the names array Mahendra to Mahesh
console.log("Modified Names Array:", names);//Output: Modified Names Array: [ 'Sareddy', 'Mahesh', 'Reddy' ]

empNames[0] = "Jonathan";//modifying the first element of the empNames array John to Jonathan
console.log("Modified Employee Names Array:", empNames);//Output: Modified Employee Names Array: [ 'Jonathan', 'Jane', 'Doe' ]

numbers[4] = 60;   //modifying the fifth element of the numbers array 50 to 60
console.log("Modified Numbers Array:", numbers);// Output: Modified Numbers Array: [ 10, 20, 30, 40, 60 ]

boolArray[2] = false;//modifying the third element of the boolArray true to false
console.log("Modified Boolean Array:", boolArray);//Output: Modified Boolean Array: [ true, false, false, false ]

mixedArray[0] = "One";//modifying the first element of the mixedArray 1 to One
console.log("Modified Mixed Type Array:", mixedArray);//Output: Modified Mixed Type Array: [ 'One', 'Two', true, 4, 'Five', false ]
console.log("-------------------");
// Adding elements to an array using push method

names.push("Kumar");//adding a new element Kumar to the end of the names array
console.log("Names Array after push:", names);//Output: Names Array after push: [ 'Sareddy', 'Mahesh', 'Reddy', 'Kumar' ]
empNames.push("Smith");//adding a new element Smith to the end of the empNames array
console.log("Employee Names Array after push:", empNames);//Output: Employee Names Array after push: [ 'Jonathan', 'Jane', 'Doe', 'Smith' ]
numbers.push(70);//adding a new element 70 to the end of the numbers array
console.log("Numbers Array after push:", numbers);//Output: Numbers Array after push: [ 10, 20, 30, 40, 60, 70 ]
boolArray.push(true);//adding a new element true to the end of the boolArray
console.log("Boolean Array after push:", boolArray);//Output: Boolean Array after push: [ true, false, false, false, true ]
mixedArray.push(100);//adding a new element 100 to the end of the mixedArray
console.log("Mixed Type Array after push:", mixedArray);//Output: Mixed Type Array after push: [ 'One', 'Two', true, 4, 'Five', false, 100 ]
console.log("-------------------");

// Removing elements from an array using pop method
const removedName = names.pop();//removing the last element from the names array
console.log("Removed Name:", removedName);//Output: Removed Name: Kumar
console.log("Names Array after pop:", names);//Output: Names Array after pop: [ 'Sareddy', 'Mahesh', 'Reddy' ]

const removedEmpName = empNames.pop();//removing the last element from the empNames array
console.log("Removed Employee Name:", removedEmpName);//Output: Removed Employee Name: Smith
console.log("Employee Names Array after pop:", empNames);//Output: Employee Names Array after pop: [ 'Jonathan', 'Jane', 'Doe' ]
const removedNumber = numbers.pop();//removing the last element from the numbers array
console.log("Removed Number:", removedNumber);
//Output: Removed Number: 70
console.log("Numbers Array after pop:", numbers);//Output: Numbers Array after pop: [ 10, 20, 30, 40, 60 ]
const removedBool = boolArray.pop();
console.log("Removed Boolean Value:", removedBool);//Output: Removed Boolean Value: true
console.log("Boolean Array after pop:", boolArray);//Output: Boolean Array after pop: [ true, false, false, false ]
const removedMixed = mixedArray.pop();
console.log("Removed Mixed Type Value:", removedMixed);//Output: Removed Mixed Type Value: 100
console.log("Mixed Type Array after pop:", mixedArray);//Output: Mixed Type Array after pop: [ 'One', 'Two', true, 4, 'Five', false ]
console.log("-------------------");

// Iterating over array elements using for loop
console.log("Iterating over Names Array:");
for (let i = 0; i < names.length; i++) {//looping through each element of the names array//i is the index variable
//names.length gives the total number of elements in the array
    console.log(`Index ${i}: ${names[i]}`);//logging each element with its index //Output: Index 0: Sareddy, Index 1: Mahesh, Index 2: Reddy
}
console.log("-------------------");

console.log("Iterating over Employee Names Array:");
for (let i = 0; i < empNames.length; i++) {//looping through each element of the empNames array
    console.log(`Index ${i}: ${empNames[i]}`);//logging each element with its index //Output: Index 0: Jonathan, Index 1: Jane, Index 2: Doe
}

console.log("-------------------");
console.log("Iterating over Numbers Array:");
for (let i = 0; i < numbers.length; i++) {//looping through each element of the numbers array
    console.log(`Index ${i}: ${numbers[i]}`);//logging each element with its index //Output: Index 0: 10, Index 1: 20, Index 2: 30, Index 3: 40, Index 4: 60
}

console.log("-------------------");
console.log("Iterating over Boolean Array:");
for (let i = 0; i < boolArray.length; i++) {//looping through each element of the boolArray
    console.log(`Index ${i}: ${boolArray[i]}`);//logging each element with its index //Output: Index 0: true, Index 1: false, Index 2: false, Index 3: false
}   

console.log("-------------------");
console.log("Iterating over Mixed Type Array:");
for (let i = 0; i < mixedArray.length; i++) {//looping through each element of the mixedArray
    console.log(`Index ${i}: ${mixedArray[i]}`);//logging each element with its index //Output: Index 0: One, Index 1: Two, Index 2: true, Index 3: 4, Index 4: Five, Index 5: false
}

console.log("-------------------");
// Iterating over array elements using for...of loop
console.log("Iterating over Names Array using for...of loop:");
for (const name of names) {//looping through each element of the names array using for...of loop
    console.log(name);//logging each element //Output: Sareddy, Mahesh, Reddy
}
console.log("-------------------");

console.log("Iterating over Employee Names Array using for...of loop:");
for (const empName of empNames) {//looping through each element of the empNames array using for...of loop
    console.log(empName);//logging each element //Output: Jonathan, Jane, Doe
}
console.log("-------------------");

console.log("Iterating over Numbers Array using for...of loop:");
for (const num of numbers) {//looping through each element of the numbers array using for...of loop
    console.log(num);//logging each element //Output: 10, 20, 30, 40, 60
}
console.log("-------------------");

console.log("Iterating over Boolean Array using for...of loop:");
for (const bool of boolArray) {//looping through each element of the boolArray using for...of loop
    console.log(bool);//logging each element //Output: true, false, false, false
}
console.log("-------------------");

console.log("Iterating over Mixed Type Array using for...of loop:");    
for (const item of mixedArray) {//looping through each element of the mixedArray using for...of loop
    console.log(item);//logging each element //Output: One, Two, true, 4, Five, false
}   

console.log("-------------------");
// Iterating over array elements using for...in loop
console.log("Iterating over Names Array using for...in loop:");
for (const index in names) {//looping through each index of the names array using for...in loop
    console.log(`Index ${index}: ${names[index]}`);//logging each element with its index //Output: Index 0: Sareddy, Index 1: Mahesh, Index 2: Reddy
}
console.log("-------------------");

console.log("Iterating over Employee Names Array using for...in loop:");
for (const index in empNames) {//looping through each index of the empNames array using for...in loop
    console.log(`Index ${index}: ${empNames[index]}`);//logging each element with its index //Output: Index 0: Jonathan, Index 1: Jane, Index 2: Doe
}

console.log("-------------------");
console.log("Iterating over Numbers Array using for...in loop:");
for (const index in numbers) {//looping through each index of the numbers array using for...in loop
    console.log(`Index ${index}: ${numbers[index]}`);//logging each element with its index //Output: Index 0: 10, Index 1: 20, Index 2: 30, Index 3: 40, Index 4: 60
}

console.log("-------------------");
console.log("Iterating over Boolean Array using for...in loop:");
for (const index in boolArray) {//looping through each index of the boolArray using for...in loop
    console.log(`Index ${index}: ${boolArray[index]}`);//logging each element with its index //Output: Index 0: true, Index 1: false, Index 2: false, Index 3: false
}
console.log("-------------------");

console.log("Iterating over Mixed Type Array using for...in loop:");
for (const index in mixedArray) {//looping through each index of the mixedArray using for...in loop
    console.log(`Index ${index}: ${mixedArray[index]}`);//logging each element with its index //Output: Index 0: One, Index 1: Two, Index 2: true, Index 3: 4, Index 4: Five, Index 5: false
}

console.log("-------------------");
// Using for...of method to iterate over array elements
console.log("Using for...of method to iterate over Names Array:");//looping through each element of the names array using for...of loop 
for (const name of names) {
    console.log(name);//logging each element //Output: Sareddy, Mahesh, Reddy
}
console.log("-------------------");

console.log("Using for...of method to iterate over Employee Names Array:");//looping through each element of the empNames array using for...of loop
for (const empName of empNames) {
    console.log(empName);//logging each element //Output: Jonathan, Jane, Doe
} 
console.log("-------------------");

console.log("Using for...of method to iterate over Numbers Array:");//looping through each element of the numbers array using for...of loop
for (const num of numbers) {
    console.log(num);//logging each element //Output: 10, 20, 30, 40, 60
}
console.log("-------------------");

console.log("Using for...of method to iterate over Boolean Array:");//looping through each element of the boolArray using for...of loop
for (const bool of boolArray) {
    console.log(bool);//logging each element //Output: true, false, false, false
}

console.log("-------------------");
console.log("Using for...of method to iterate over Mixed Type Array:");
for (const item of mixedArray) {//looping through each element of the mixedArray using for...of loop
    console.log(item);//logging each element //Output: One, Two, true, 4, Five, false
}
console.log("-------------------");

// Using forEach method to iterate over array elements
console.log("Using forEach method to iterate over Names Array:");
names.forEach((name, index) => {//using forEach method to loop through each element of the names array
    console.log(`Index ${index}: ${name}`);//logging each element with its index //Output: Index 0: Sareddy, Index 1: Mahesh, Index 2: Reddy
});
console.log("-------------------");

console.log("Using forEach method to iterate over Employee Names Array:");
empNames.forEach((empName, index) => {//using forEach method to loop through each element of the empNames array
    console.log(`Index ${index}: ${empName}`);//logging each element with its index //Output: Index 0: Jonathan, Index 1: Jane, Index 2: Doe
});

console.log("-------------------");
console.log("Using forEach method to iterate over Numbers Array:");
numbers.forEach((num, index) => {//using forEach method to loop through each element of the numbers array
    console.log(`Index ${index}: ${num}`);//logging each element with its index //Output: Index 0: 10, Index 1: 20, Index 2: 30, Index 3: 40, Index 4: 60
}); 

console.log("-------------------");
console.log("Using forEach method to iterate over Boolean Array:");
boolArray.forEach((bool, index) => {//using forEach method to loop through each element of the boolArray
    console.log(`Index ${index}: ${bool}`);//logging each element with its index //Output: Index 0: true, Index 1: false, Index 2: false, Index 3: false
}
);
console.log("-------------------");

console.log("Using forEach method to iterate over Mixed Type Array:");
mixedArray.forEach((item, index) => {//using forEach method to loop through each element of the mixedArray
    console.log(`Index ${index}: ${item}`);//logging each element with its index //Output: Index 0: One, Index 1: Two, Index 2: true, Index 3: 4, Index 4: Five, Index 5: false
});
console.log("-------------------");
// You can explore more array methods and functionalities in TypeScript as needed.




