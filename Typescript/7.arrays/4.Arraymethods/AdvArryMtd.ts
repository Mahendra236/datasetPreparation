// foreach(), map(), filter(), reduce(), some(), every(), find()
console.log("Advanced Array Methods Demo:");
console.log("-------------------");

//map() method creates a new array populated with the results of calling a provided function on every element in the calling array
// Example: Using map to double each number in the array
let numbers: number[] = [1, 2, 3, 4, 5];
let doubledNumbers = numbers.map(num => num * 2);
console.log("Original Numbers:", numbers);//Output: [1, 2, 3, 4, 5]
console.log("Doubled Numbers using map():", doubledNumbers);//Output: [2, 4, 6, 8, 10]
console.log("-------------------");

//filter() method creates a new array with all elements that pass the test implemented by the provided function
// Example: Using filter to get even numbers from the array
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even Numbers using filter():", evenNumbers);//Output: [2, 4]
console.log("-------------------");

//reduce() method executes a reducer function on each element of the array, resulting in a single output value
// Example: Using reduce to calculate the sum of all numbers in the array
let sumOfNumbers = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Sum of Numbers using reduce():", sumOfNumbers);//Output: 15
console.log("-------------------");

//forEach() method executes a provided function once for each array element
// Example: Using forEach to print each number in the array
console.log("Using forEach to print each number:");
numbers.forEach(num => console.log(num));//Output: 1 2 3 4 5 (each on new line)
console.log("-------------------");

//find() method returns the value of the first element in the array that satisfies the provided testing function
// Example: Using find to get the first number greater than 3
let firstGreaterThanThree = numbers.find(num => num > 3);
console.log("First number greater than 3 using find():", firstGreaterThanThree);//Output: 4
console.log("-------------------");

//some() method tests whether at least one element in the array passes the test implemented by the provided function
// Example: Using some to check if any number is greater than 4
let anyGreaterThanFour = numbers.some(num => num > 4);
console.log("Any number greater than 4 using some():", anyGreaterThanFour);//Output: true
console.log("-------------------");

//every() method tests whether all elements in the array pass the test implemented by the provided function
// Example: Using every to check if all numbers are less than 10
let allLessThanTen = numbers.every(num => num < 10);
console.log("All numbers less than 10 using every():", allLessThanTen);//Output: true
console.log("-------------------");

// Example arrays for demonstration of additional methods
let numArray: number[] = [-1, 0, 2, 3, 4, 5, 6];
let strArray: string[] = ["avocado", "apricot", "banana", "cherry", "date", "elderberry", "fig"];   
// splice() method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place
// slice() method returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included)
// indexOf() method returns the first index at which a given element can be found in the array, or -1 if it is not present
// includes() method determines whether an array includes a certain value among its entries, returning true or false as appropriate
console.log("-------------------");
// Example: Using sort to sort an array of numbers
let unsorted: number[] = [5, 2, 9, 1, 5, 6];
let sorted = [...unsorted].sort((a, b) => a - b);//sorting the array in ascending order (creating copy)
console.log("Unsorted array:", unsorted);
console.log("Sorted array using sort():", sorted);
//Output: [1, 2, 5, 5, 6, 9]
console.log("-------------------");

// Example: Using concat to merge two arrays
let moreNums: number[] = [8, 9, 10];
let combinedNums = numArray.concat(moreNums);//merging two number arrays using concat()
let moreStrs: string[] = ["honeydew", "kiwi"];
let combinedStrs = strArray.concat(moreStrs);//merging two string arrays using concat()
let combinedMixed = numArray.concat(moreStrs);//merging number and string arrays using concat()
console.log("Original Number Array:", numArray);//Output: [-1, 0, 2, 3, 4, 5, 6]
console.log("Original String Array:", strArray);//Output: ["avocado", "apricot", "banana", "cherry", "date", "elderberry", "fig"]
console.log("-------------------");

console.log("Numbers greater than 2 using filter():", filteredNums);//Output: [3, 4, 5, 6]
console.log("-------------------");

// End of Advanced Array Methods Demo
