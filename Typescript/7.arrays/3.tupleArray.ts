//tuple is an array with fixed number of elements where each element can have a different type
// Tuple arrays are useful when you want to group related values of different types together.
//tuple helps to represent a collection of values with different types in a single variable.
// Syntax: let tupleArray: [type1, type2, ...] = [value1, value2, ...];
// Here is an example:
console.log("Tuple Array Demo:");
console.log("-------------------");

let person: [string, number, boolean] = ["Alice", 30, true];//tuple with three elements of different types(string, number, boolean)
console.log(`Name: ${person[0]}`);//accessing first element of the tuple
console.log(`Age: ${person[1]}`);//accessing second element of the tuple
console.log(`Is Employed: ${person[2]}`);//accessing third element of the tuple
console.log("-------------------");

// Example with different types 
let product: [number, string, number] = [101, "Laptop", 999.99];//tuple with three elements of different types(number, string, number)
console.log(`Product ID: ${product[0]}`);//accessing first element of the tuple
console.log(`Product Name: ${product[1]}`);//accessing second element of the tuple
console.log(`Product Price: $${product[2]}`);//accessing third element of the tuple
console.log("-------------------");
// Example with mixed types
let mixedTuple: [string, number, boolean, string] = ["Bob", 25, false, "Developer"];//tuple with four elements of different types(string, number, boolean, string)
console.log(`Name: ${mixedTuple[0]}`);
console.log(`Age: ${mixedTuple[1]}`);
console.log(`Is Employed: ${mixedTuple[2]}`);
console.log(`Occupation: ${mixedTuple[3]}`);
console.log("-------------------");

// Example with tuple arrays
let tupleArray: [number, string][] = [//array of tuples where each tuple has two elements(number, string)
    [1, "Apple"],
    [2, "Banana"],
    [3, "Cherry"]
];
for (let i = 0; i < tupleArray.length; i++) {
    console.log(`ID: ${tupleArray[i][0]}, Name: ${tupleArray[i][1]}`);//accessing elements of each tuple in the array
}

console.log("-------------------");
// Example with function returning a tuple
function getUserInfo(): [number, string, boolean] {//function with no parameters that returns a tuple with three elements(number, string, boolean)
    return [1, "Alice", true];
}
const userInfo = getUserInfo();//storing the returned tuple from the function in a variable
console.log(`User ID: ${userInfo[0]}`);//accessing first element of the returned tuple
console.log(`User Name: ${userInfo[1]}`);//accessing second element of the returned tuple
console.log(`Is Active: ${userInfo[2]}`);
console.log("-------------------");
// Example with destructuring a tuple
let employee: [number, string, string] = [101, "John Doe", "Manager"];
let [empId, empName, empRole] = employee;//destructuring the tuple into individual variables
console.log(`Employee ID: ${empId}`);//accessing destructured variable
console.log(`Employee Name: ${empName}`);//accessing destructured variable
console.log(`Employee Role: ${empRole}`);//accessing destructured variable
console.log("-------------------");

// Example with nested tuples
let nestedTuple: [string, [number, string]] = ["Order1", [1001, "Pending"]];
console.log(`Order Name: ${nestedTuple[0]}`);//accessing first element of the outer tuple
console.log(`Order ID: ${nestedTuple[1][0]}`);//accessing first element of the inner tuple
console.log(`Order Status: ${nestedTuple[1][1]}`);//accessing second element of the inner tuple
console.log("-------------------");
// Example with optional elements in tuple
let optionalTuple: [string, number, boolean?] = ["Charlie", 28];//tuple with an optional third element(boolean)
console.log(`Name: ${optionalTuple[0]}`);//accessing first element of the tuple
console.log(`Age: ${optionalTuple[1]}`);//accessing second element of the tuple
console.log(`Is Married: ${optionalTuple[2] !== undefined ? optionalTuple[2] : "Not Provided"}`);//checking if the optional third element is provided
console.log("-------------------");

// Example with readonly tuple
let readonlyTuple: readonly [number, string] = [1, "ReadOnly"];//readonly tuple with two elements(number, string)
console.log(`ID: ${readonlyTuple[0]}`);//accessing first element of the readonly tuple
console.log(`Name: ${readonlyTuple[1]}`);//accessing second element of the readonly tuple
console.log("-------------------");

// Example with tuple array manipulation
let scores: [string, number][] = [//array of tuples where each tuple has two elements(string, number)
    ["Alice", 85],
    ["Bob", 92],
    ["Charlie", 78]
];
scores.push(["David", 88]);

for (let i = 0; i < scores.length; i++) {
    console.log(`Name: ${scores[i][0]}, Score: ${scores[i][1]}`);//accessing elements of each tuple in the array
}

console.log("-------------------");
// Example with tuple type alias
type Coordinate = [number, number];
let point: Coordinate = [10, 20];//using the type alias to define a tuple
console.log(`X: ${point[0]}`);//accessing first element of the tuple
console.log(`Y: ${point[1]}`);//accessing second element of the tuple
console.log("-------------------");

// Example with function parameter as tuple
function displayPoint(point: [number, number]): void {//function with a parameter(point) of tuple type and no return type(void)
    console.log(`Point Coordinates - X: ${point[0]}, Y: ${point[1]}`);//accessing elements of the tuple parameter
}
displayPoint([15, 25]);//calling the function with a tuple argument
console.log("-------------------");
// Example with tuple spread operator
let tuple1: [number, string] = [1, "One"];
let tuple2: [boolean, number] = [true, 2];
let combinedTuple: [number, string, boolean, number] = [...tuple1, ...tuple2];//using spread operator to combine two tuples into one
console.log(`Combined Tuple: ${combinedTuple}`);//accessing the combined tuple
console.log("-------------------");

// Example with tuple length
let sampleTuple: [string, number, boolean] = ["Sample", 100, false];
console.log(`Tuple Length: ${sampleTuple.length}`);

console.log("-------------------");
// Example with tuple comparison
let tupleA: [number, string] = [1, "Test"];
let tupleB: [number, string] = [1, "Test"];
let areTuplesEqual = tupleA[0] === tupleB[0] && tupleA[1] === tupleB[1];
console.log(`Are Tuples Equal: ${areTuplesEqual}`);//checking if two tuples are equal by comparing their elements
console.log("-------------------");

// Example with tuple conversion to array
let convertTuple: [string, number, boolean] = ["Convert", 50, true];
let arrayFromTuple: (string | number | boolean)[] = Array.from(convertTuple);
console.log(`Array from Tuple: ${arrayFromTuple}`);//converting tuple to array and logging it
console.log("-------------------");

// Example with tuple iteration
let iterateTuple: [string, number, boolean] = ["Iterate", 75, false];
for (let element of iterateTuple) {
    console.log(`Element: ${element}`);//iterating over each element of the tuple and logging it
}
console.log("-------------------");

// Example with tuple destructuring in function parameters
function printEmployeeInfo([id, name, role]: [number, string, string]): void {//function with destructured tuple parameter and no return type(void)
    console.log(`Employee ID: ${id}, Name: ${name}, Role: ${role}`);//accessing destructured elements of the tuple parameter
}
printEmployeeInfo([201, "Eve", "Designer"]);//calling the function with a tuple argument
console.log("-------------------");

// Example with tuple default values
function createAccount(name: string, age: number, isActive: boolean = true): [string, number, boolean] {//function with default parameter(isActive) and return type tuple
    return [name, age, isActive];
}
const account = createAccount("Frank", 35);//calling the function without providing the optional parameter
console.log(`Account Info - Name: ${account[0]}, Age: ${account[1]}, Is Active: ${account[2]}`);    //accessing elements of the returned tuple
console.log("-------------------");

// Example with tuple filtering
let dataTupleArray: [number, string][] = [//array of tuples where each tuple has two elements(number, string)
    [1, "Active"],
    [2, "Inactive"],
    [3, "Active"]
];
let activeTuples = dataTupleArray.filter(tuple => tuple[1] === "Active");//filtering tuples based on the second element
console.log("Active Tuples:");
activeTuples.forEach(tuple => {
    console.log(`ID: ${tuple[0]}, Status: ${tuple[1]}`);//accessing elements of the filtered tuples
}
);
console.log("-------------------");

// Example with tuple mapping
let numbersTupleArray: [number, number][] = [//array of tuples where each tuple has two elements(number, number)
    [1, 2],
    [3, 4],
    [5, 6]
];
let squaredTuples = numbersTupleArray.map(tuple => [tuple[0], tuple[1] * tuple[1]] as [number, number]);//mapping tuples to create new tuples with squared second element
console.log("Squared Tuples:");
squaredTuples.forEach(tuple => {
    console.log(`Original: ${tuple[0]}, Squared: ${tuple[1]}`);//accessing elements of the mapped tuples
}

);
console.log("-------------------");

// Example with tuple sorting
let unsortedTupleArray: [string, number][] = [//array of tuples where each tuple has two elements(string, number)
    ["Charlie", 3],
    ["Alice", 1],
    ["Bob", 2]
];
unsortedTupleArray.sort((a, b) => a[1] - b[1]);
console.log("Sorted Tuples by Number:");
unsortedTupleArray.forEach(tuple => {
    console.log(`Name: ${tuple[0]}, Number: ${tuple[1]}`);//accessing elements of the sorted tuples
}
);
console.log("-------------------");

// Example with tuple reduction
let reduceTupleArray: [string, number][] = [//array of tuples where each tuple has two elements(string, number)
    ["A", 10],  
    ["B", 20],
    ["C", 30]
];
let total = reduceTupleArray.reduce((acc, tuple) => acc + tuple[1], 0);//reducing the array of tuples to calculate the total of the second elements
console.log(`Total of Numbers in Tuples: ${total}`);
console.log("-------------------");
// Example with tuple searching
let searchTupleArray: [number, string][] = [//array of tuples where each tuple has two elements(number, string)
    [1, "One"],
    [2, "Two"],
    [3, "Three"]
];
let searchResult = searchTupleArray.find(tuple => tuple[0] === 2);

if (searchResult) {
    console.log(`Found Tuple - ID: ${searchResult[0]}, Name: ${searchResult[1]}`);//accessing elements of the found tuple
} else {
    console.log("Tuple not found");
}   

console.log("-------------------");

// Example with tuple modification
let modifyTuple: [string, number] = ["Initial", 100];//tuple with two elements(string, number)
modifyTuple[0] = "Modified";//modifying the first element of the tuple
modifyTuple[1] = 200;
console.log(`Modified Tuple - Name: ${modifyTuple[0]}, Value: ${modifyTuple[1]}`);//accessing modified elements of the tuple
console.log("-------------------");
// Example with tuple cloning
let originalTuple: [number, string, boolean] = [1, "Original", true];
let clonedTuple: [number, string, boolean] = [...originalTuple];//cloning the tuple using spread operator