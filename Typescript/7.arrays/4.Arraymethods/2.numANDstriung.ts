// number and string array methods in TypeScript
// This file demonstrates various built-in array methods for both number and string arrays.
// It includes examples of methods like map, filter, reduce, and more.
console.log("Number and String Array Methods Demo:");
console.log("-------------------");

let numArray: number[] = [1, 2, 3, 4, 5];
let strArray: string[] = ["apple", "banana", "cherry", "date", "elderberry"];

console.log("Original Number Array:", numArray);
console.log("Original String Array:", strArray);
console.log("-------------------");

// length attribute
console.log("Length of Number Array:", numArray.length);//Output: 5
console.log("Length of String Array:", strArray.length);//Output: 5
console.log("-------------------");

//push() method adds one or more elements to the end of an array
numArray.push(6, 7);
strArray.push("fig", "grape");
console.log("After push - Number Array:", numArray);//Output: [1, 2, 3, 4, 5, 6, 7]
console.log("After push - String Array:", strArray);//Output: ["apple", "banana", "cherry", "date", "elderberry", "fig", "grape"]
console.log("-------------------");

//pop method removes the last element from an array
let lastNum = numArray.pop(); //lastNum holds the removed number 7
let lastStr = strArray.pop(); //lastStr holds the removed string "grape"
console.log("After pop - Number Array:", numArray);//Output: [1, 2, 3, 4, 5, 6]
console.log("Popped Number:", lastNum);//Output: 7  
console.log("After pop - String Array:", strArray);//Output: ["apple", "banana", "cherry", "date", "elderberry", "fig"]
console.log("Popped String:", lastStr);//Output: "grape"    
console.log("-------------------");

//swift() method removes the first element from an array
let firstNum = numArray.shift(); //firstNum holds the removed number 1
let firstStr = strArray.shift(); //firstStr holds the removed string "apple"
console.log("After shift - Number Array:", numArray);//Output: [2, 3, 4, 5, 6]
console.log("Shifted Number:", firstNum);
console.log("After shift - String Array:", strArray);//Output: ["banana", "cherry", "date", "elderberry", "fig"]
console.log("Shifted String:", firstStr);
console.log("-------------------");

//unshift() method adds one or more elements to the beginning of an array
//Syntax: array.unshift(element1, element2, ..., elementN)
numArray.unshift(0, -1);
strArray.unshift("avocado", "apricot");
console.log("After unshift - Number Array:", numArray);//Output: [-1, 0, 2, 3, 4, 5, 6]
console.log("After unshift - String Array:", strArray);//Output: ["avocado", "apricot", "banana", "cherry", "date", "elderberry", "fig"]
console.log("-------------------");

//concat() method merges two or more arrays adding the elements of the subsequent arrays to the end of the first array
//Syntax: array1.concat(array2, array3, ..., arrayN)
let moreNums: number[] = [8, 9, 10];
let moreStrs: string[] = ["honeydew", "kiwi"];
let combinedNums = numArray.concat(moreNums);
let combinedStrs = strArray.concat(moreStrs);
let combinedMixed = numArray.concat(moreStrs as any);//using 'as any' to bypass type checking for demonstration

console.log("Combined Number Array using concat():", combinedNums);//Output: [-1, 0, 2, 3, 4, 5, 6, 8, 9, 10]
console.log("Combined String Array using concat():", combinedStrs);//Output: ["avocado", "apricot", "banana", "cherry", "date", "elderberry", "fig", "honeydew", "kiwi"]
console.log("Combined Mixed Array using concat():", combinedMixed);//Output: [-1, 0, 2, 3, 4, 5, 6, "honeydew", "kiwi"]
console.log("-------------------");

//slice() method returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included)
//Syntax: array.slice(start, end)
let slicedNums = numArray.slice(1, 5); //slicing from index 1 to 5 (not including 5)
let slicedStrs = strArray.slice(2); //slicing from index 2 to the end
console.log("Sliced Number Array using slice():", slicedNums);//Output: [0, 2, 3, 4]
console.log("Sliced String Array using slice():", slicedStrs);//Output: ["banana", "cherry", "date", "elderberry", "fig"]
console.log("-------------------");

//splice() method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place
//Syntax: array.splice(start, deleteCount, item1, item2, ..., itemN)
let splicedNums = [...numArray]; //creating a copy to demonstrate splice
let splicedStrs = [...strArray]; //creating a copy to demonstrate splice
splicedNums.splice(2, 2, 99, 100); //at index 2, remove 2 elements and add 99, 100
splicedStrs.splice(1, 3, "blueberry", "cantaloupe"); //at index 1, remove 3 elements and add "blueberry", "cantaloupe"
console.log("original Number Array before splice demonstration:", numArray);
console.log("Spliced Number Array using splice():", splicedNums);//Output: [-1, 0, 99, 100, 5, 6]
console.log("original String Array before splice demonstration:", strArray);
console.log("Spliced String Array using splice():", splicedStrs);//Output: ["avocado", "blueberry", "cantaloupe", "elderberry", "fig"]
console.log("-------------------");

//slice removes elements and returns a new array without modifying the original array
//splice modifies the original array by removing/replacing/adding elements
console.log("Original Number Array after splice demonstration:", numArray);//Output: [-1, 0, 2, 3, 4, 5, 6]
console.log("Original String Array after splice demonstration:", strArray);//Output: ["avocado", "apricot", "banana", "cherry", "date", "elderberry", "fig"]
console.log("-------------------"); 

// indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present
let indexNum = numArray.indexOf(3);
let indexStr = strArray.indexOf("date");
console.log("Index of 3 in Number Array using indexOf():", indexNum);//Output: 3
console.log("Index of 'date' in String Array using indexOf():", indexStr);//Output: 4

//negative index example
let negIndexNum = numArray.indexOf(10);
let negIndexStr = strArray.indexOf("kiwi");
console.log("Index of 10 in Number Array using indexOf() (not found):", negIndexNum);//Output: -1
console.log("Index of 'kiwi' in String Array using indexOf() (not found):", negIndexStr);//Output: -1
console.log("-------------------");

// includes() method determines whether an array includes a certain value among its entries, returning true or false as appropriate
let hasNum = numArray.includes(4);
let hasStr = strArray.includes("kiwi");

console.log("Does Number Array include 4 using includes()?:", hasNum);//Output: true
console.log("Does String Array include 'kiwi' using includes()?:", hasStr);//Output: false

//negative includes example
let hasNegNum = numArray.includes(10);
let hasNegStr = strArray.includes("mango");
console.log("Does Number Array include 10 using includes()?:", hasNegNum);//Output: false
console.log("Does String Array include 'mango' using includes()?:", hasNegStr);//Output: false
console.log("-------------------");

// Example: Using filter to get numbers greater than a certain value
let filteredNums = numArray.filter(num => num > 2);//using filter to get numbers greater than 2
let filteredStrs = strArray.filter(str => str.length > 5);//using filter to get strings with length greater than 5
console.log("Numbers greater than 2 using filter():", filteredNums);
console.log("Strings with length greater than 5 using filter():", filteredStrs);//Output: ['banana', 'cherry', 'elderberry']
console.log("-------------------");

//toString() method converts an array to a string and returns the result
let numString = numArray.toString();
let strString = strArray.toString();
console.log("Number Array converted to string using toString():", numString);//Output: "-1,0,2,3,4,5,6"
console.log("String Array converted to string using toString():", strString);//Output: "avocado,apricot,banana,cherry,date,elderberry,fig"
console.log("-------------------");

// Example: Using join() to create a string from array elements with a specified separator
let joinedNumString = numArray.join(" - ");
let joinedStrString = strArray.join(" | ");
console.log("Number Array joined to string using join():", joinedNumString);//Output: "-1 - 0 - 2 - 3 - 4 - 5 - 6"
console.log("String Array joined to string using join():", joinedStrString);//Output: "avocado | apricot | banana | cherry | date | elderberry | fig"
console.log("-------------------");

// Example: Using reverse() to reverse the order of elements in the array .original array remains unchanged
let reversedNums = [...numArray].reverse();//creating a copy to demonstrate reverse
let reversedStrs = [...strArray].reverse(); //creating a copy to demonstrate reverse
console.log("Reversed Number Array using reverse():", reversedNums);//Output: [6, 5, 4, 3, 2, 0, -1]
console.log("Original Number Array before reverse():", numArray);
console.log("Reversed String Array using reverse():", reversedStrs);//Output: ['fig', 'elderberry', 'date', 'cherry', 'banana', 'apricot', 'avocado']
console.log("Original String Array before reverse():", strArray);

console.log("-------------------");

// Example: Using map() to create a new array by applying a function to each element


