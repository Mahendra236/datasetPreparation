"use strict";
//Statements types in TypeScript
//Conditional Statements/decision Making Statements
//1.if statement
//2.if...else statement
//3.nested if statement
//4.switch statement
//looping Statements
//jumping Statements
//conditional Statements are used to perform different actions based on different conditions
//1. if statement: used to execute a block of code if a specified condition is true
console.log("If Statement Demo:");
console.log("-------------------");
// Example: Using if statement to check if a number is positive 
let num = 10;
if (num > 0) {
    console.log(`${num} is a positive number.`);
}
// Output: 10 is a positive number.
// Example: Using if statement to check if a number is even
num = 7;
if (num % 2 === 0) {
    console.log(`${num} is an even number.`);
}
// No output since 7 is not even
//2. if...else statement: used to execute one block of code if a specified condition is true, and another block of code if the condition is false
console.log("\nIf...Else Statement Demo:");
console.log("-------------------------");
// Example: Using if...else statement to check if a number is even or odd
num = 8;
if (num % 2 === 0) {
    console.log(`${num} is an even number.`);
}
else {
    console.log(`${num} is an odd number.`);
}
// Output: 8 is an even number.
num = 11;
if (num % 2 === 0) {
    console.log(`${num} is an even number.`);
}
else {
    console.log(`${num} is an odd number.`);
}
//Example: Using if...else statement to check if a person is eligible to vote
let age = 20;
if (age >= 18) {
    console.log("Eligible to vote.");
}
else {
    console.log("Not eligible to vote.");
}
// Output: Eligible to vote.
age = 16;
if (age >= 18) {
    console.log("Eligible to vote.");
}
else {
    console.log("Not eligible to vote.");
}
// Output: Not eligible to vote.
//3. nested if statement: used to check multiple conditions by placing one if...else statement inside another if...else statement
console.log("\nNested If Statement Demo:");
console.log("-------------------------");
// Example: Using nested if statement to determine grade based on score
let score = 85;
if (score >= 90) {
    console.log("Grade: A");
}
else {
    if (score >= 80) {
        console.log("Grade: B");
    }
    else {
        if (score >= 70) {
            console.log("Grade: C");
        }
        else {
            console.log("Grade: F");
        }
    }
}
// Output: Grade: B
score = 65;
if (score >= 90) {
    console.log("Grade: A");
}
else {
    if (score >= 80) {
        console.log("Grade: B");
    }
    else {
        if (score >= 70) {
            console.log("Grade: C");
        }
        else {
            console.log("Grade: F");
        }
    }
}
// Output: Grade: F
// Example: Using nested if statement to determine medal based on rank
let rank = 5;
if (rank == 1) {
    console.log("Gold Medal");
}
else if (rank == 2) {
    console.log("Silver Medal");
}
else if (rank == 3) {
    console.log("Bronze Medal");
}
else {
    console.log("No Medal");
}
// Output: Grade: F
let browser = "Chrome";
if (browser === "Chrome") {
    console.log("Google Chrome browser selected.");
}
else {
    if (browser === "Firefox") {
        console.log("Mozilla Firefox browser selected.");
    }
    else {
        if (browser === "Safari") {
            console.log("Apple Safari browser selected.");
        }
        else {
            console.log("Unknown browser.");
        }
    }
}
// Output: Google Chrome browser selected.
browser = "Edge";
if (browser === "Chrome") {
    console.log("Google Chrome browser selected.");
}
else {
    if (browser === "Firefox") {
        console.log("Mozilla Firefox browser selected.");
    }
    else {
        if (browser === "Safari") {
            console.log("Apple Safari browser selected.");
        }
        else {
            console.log("Unknown browser.");
        }
    }
}
// Output: Unknown browser.
//4. switch statement: used to perform different actions based on different conditions by evaluating an expression against multiple possible cases
console.log("\nSwitch Statement Demo:");
console.log("-----------------------");
// Example: Using switch statement to determine day of the week based on number
//syntax:
//switch(expression){
// case value1:
//   //code to be executed if expression matches value1
//   break;
// case value2:
//   //code to be executed if expression matches value2
//   break;
// ...
// default:
//   //code to be executed if expression doesn't match any case
//   break;
//}
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number.");
        break;
}
// Output: Wednesday
// Example: Using switch statement to determine fruit color based on fruit name
let fruit = "Banana";
switch (fruit) {
    case "Apple":
        console.log("Color: Red or Green");
        break;
    case "Banana":
        console.log("Color: Yellow");
        break;
    case "Orange":
        console.log("Color: Orange");
        break;
    case "Grapes":
        console.log("Color: Purple or Green");
        break;
    default:
        console.log("Unknown fruit.");
        break;
}
// Output: Color: Yellow
//Example: Using switch statement to determine traffic light action based on color
let lightColor = "Green";
switch (lightColor) {
    case "Red":
        console.log("Action: Stop");
        break;
    case "Yellow":
        console.log("Action: Caution");
        break;
    case "Green":
        console.log("Action: Go");
        break;
    default:
        console.log("Invalid light color.");
        break;
}
// Output: Action: Go
//Example: including an expression in switch case
let marks = 75;
switch (true) {
    case (marks >= 90):
        console.log("Grade: A");
        break;
    case (marks >= 80):
        console.log("Grade: B");
        break;
    case (marks >= 70):
        console.log("Grade: C");
        break;
    case (marks >= 60):
        console.log("Grade: D");
        break;
    default:
        console.log("Grade: F");
        break;
}
// Output: Grade: C
//example: switch with fall through cases
let month = 4;
let season;
switch (month) {
    case 12:
    case 1:
    case 2:
        season = "Winter";
        break;
    case 3:
    case 4:
    case 5:
        season = "Spring";
        break;
    case 6:
    case 7:
    case 8:
        season = "Summer";
        break;
    case 9:
    case 10:
    case 11:
        season = "Autumn";
        break;
    default:
        season = "Invalid month";
        break;
}
console.log(`Month: ${month}, Season: ${season}`);
// Output: Month: 4, Season: Spring
// Example: switch with multiple statements in a case
let grade = "B";
switch (grade) {
    case "A":
        console.log("Excellent!");
        console.log("You scored between 90-100.");
        break;
    case "B":
        console.log("Very Good!");
        console.log("You scored between 80-89.");
        break;
    case "C":
        console.log("Good!");
        console.log("You scored between 70-79.");
        break;
    default:
        console.log("Keep trying!");
        break;
}
// Output: Very Good!
//         You scored between 80-89.    
//Example: switch with enum
var Direction;
(function (Direction) {
    Direction[Direction["North"] = 0] = "North";
    Direction[Direction["South"] = 1] = "South";
    Direction[Direction["East"] = 2] = "East";
    Direction[Direction["West"] = 3] = "West";
})(Direction || (Direction = {}));
let dir = Direction.East;
switch (dir) {
    case Direction.North:
        console.log("Direction: North");
        break;
    case Direction.South:
        console.log("Direction: South");
        break;
    case Direction.East:
        console.log("Direction: East");
        break;
    case Direction.West:
        console.log("Direction: West");
        break;
    default:
        console.log("Unknown direction.");
        break;
}
// Output: Direction: East
//example: switch with typeof
let value = 42;
switch (typeof value) {
    case "number":
        console.log("Value is a number.");
        break;
    case "string":
        console.log("Value is a string.");
        break;
    case "boolean":
        console.log("Value is a boolean.");
        break;
    default:
        console.log("Value is of unknown type.");
        break;
}
// Output: Value is a number.
//example: switch with nested switch
let vehicleType = "Car";
let vehicleModel = "Sedan";
switch (vehicleType) {
    case "Car":
        switch (vehicleModel) {
            case "Sedan":
                console.log("You selected a Sedan Car.");
                break;
            case "SUV":
                console.log("You selected an SUV Car.");
                break;
            default:
                console.log("Unknown Car model.");
                break;
        }
        break;
    case "Bike":
        switch (vehicleModel) {
            case "Sport":
                console.log("You selected a Sport Bike.");
                break;
            case "Cruiser":
                console.log("You selected a Cruiser Bike.");
                break;
            default:
                console.log("Unknown Bike model.");
                break;
        }
        break;
    default:
        console.log("Unknown vehicle type.");
        break;
}
// Output: You selected a Sedan Car.
// Example: switch with grouped cases
let food = "Pizza";
switch (food) {
    case "Pizza":
    case "Burger":
    case "Pasta":
        console.log("You selected a fast food item.");
        break;
    case "Salad":
    case "Soup":
        console.log("You selected a healthy food item.");
        break;
    default:
        console.log("Unknown food item.");
        break;
}
// Output: You selected a fast food item.
//Example: switch with default case only
let command = "Start";
switch (command) {
    default:
        console.log("Executing command:", command);
        break;
}
// Output: Executing command: Start
//Example: switch with no break statements (fall through)
let level = 2;
console.log("Level and above:");
switch (level) {
    case 1:
        console.log("Level 1");
    case 2:
        console.log("Level 2");
    case 3:
        console.log("Level 3");
        break;
    default:
        console.log("Unknown level.");
        break;
}
// Output: Level and above:
//         Level 2
//         Level 3
//ERXAMPLE: switch with function calls in cases
function start() {
    console.log("System starting...");
}
function stop() {
    console.log("System stopping...");
}
let action = "Start";
switch (action) {
    case "Start":
        start();
        break;
    case "Stop":
        stop();
        break;
    default:
        console.log("Unknown action.");
        break;
}
// Output: System starting... 
//# sourceMappingURL=conditional.js.map