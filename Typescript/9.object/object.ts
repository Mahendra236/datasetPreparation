//object is a collection of key-value pairs where keys are strings (or symbols) and values can be of any type
//objects are used to store and organize data in a structured way
//Objet contain properties and methods
//properties are key-value pairs that hold data //example: name: "John", age: 30
//methods are functions that are associated with an object and can perform actions using the object's data 
//example: greet(): void { console.log("Hello, " + this.name); }
// This file serves as a guide for understanding how to work with objects in TypeScript.
//Syntax to define an object: let objName: {key1: type1, key2: type2, ...} = {key1: value1, key2: value2, ...};
console.log("Object Demo:");
console.log("-------------------");

// Example: Defining and using a employee object
//employee --name, id, department, salary, position
// bonus(), promote(), transfer(), displayInfo(), calculateAnnualSalary(), getDetails()
// Defining the employee object with properties and a method


//student --name, id, grade, major, gpa
// enroll(), updateGPA(), displayInfo(), graduate(), getDetails()

//different ways to create an object in TypeScript/javaScript
//1. Object type -directly defining the object type and initializing it
//2. inline object type  - defining the object type inline while declaring the variable
//3. Using Interface - defining an interface and then creating an object of that interface type
//4. Using Class - defining a class and then creating an object of that class
//5. Using alias type - defining a type alias and then creating an object of that type

//1. Using Object Literal Syntax
// Object represents all values  are non-primitive types
//non-primitive types include objects, arrays, and functions
//non-primitive types are mutable and can store multiple values
//Syntax: let objName: {key1: type1, key2: type2, ...} = {key1: value1, key2: value2, ...};

let employee: { name: string; id: number; department: string; salary: number; position?: string; displayInfo: () => void; [key: string]: any } = { 
    name: "John Doe", 
    id: 101, 
    department: "Engineering", 
    salary: 75000, 
    position: "Software Engineer", 
    displayInfo: function(): void {
        console.log(`Employee Info: Name: ${this.name}, ID: ${this.id}, Department: ${this.department}, Salary: ${this.salary}, Position: ${this.position}`);
        //Output using bracket notation since 'this' keyword is not recognized in object literal with type 'object'
        //bracket notation allows accessing object properties using string keys
        //syntax: objectName['key']
        // Here, we use employee['name'] to access the name property of the employee object
        console.log(`Employee Info (bracket notation): Name: ${employee['name']}, ID: ${employee['id']}, Department: ${employee['department']}, Salary: ${employee['salary']}, Position: ${employee['position']}`);
        //Output: Employee Info: Name: John Doe, ID: 101, Department: Engineering, Salary: 75000, Position: Software Engineer
        //The method displayInfo logs the employee's information to the console
    }
};

console.log(typeof employee); //Output: object

employee.displayInfo();
//Output: Employee Info: Name: 'John Doe, ID: 101, Department: Engineering, Salary: 75000, Position: Software Engineer
console.log("-------------------");
//defining an object using object literal syntax

let student: { name: string; id: number; grade?: string; major: string; gpa: number;
    displayInfo: () => void; [key: string]: any } = {
    name: "Alice Smith",
    id: 202,
    grade: "Junior",
    major: "Computer Science",
    gpa: 3.8,
    displayInfo: function(): void {
        console.log(`Student Info: Name: ${this.name}, ID: ${this.id}, Grade: ${this.grade}, Major: ${this.major}, GPA: ${this.gpa}`);
    }
};

student.displayInfo();
//Output: Student Info: Name: Alice Smith, ID: 202, Grade: Junior, Major: Computer Science, GPA: 3.8
console.log("-------------------");


//accessing object properties using dot(.) notation and bracket notation([])
console.log("Accessing Employee Properties:");
console.log("Using Dot Notation - Name:", employee.name); //Output: John Doe
console.log("Using Bracket Notation - ID:", employee['id']); //Output: 101
console.log("-------------------");

console.log("Accessing Student Properties:");
console.log("Using Dot Notation - Major:", student.major); //Output: Computer Science
console.log("Using Bracket Notation - GPA:", student['gpa']); //Output: 3.8
console.log("-------------------");

// Modifying object properties
employee.salary = 80000; //Updating salary using dot notation
student.gpa = 3.9; //Updating GPA using dot notation
console.log("After Modifying Properties:");
employee.displayInfo();
student.displayInfo();
//Output: Employee Info: Name: John Doe, ID: 101, Department: Engineering, Salary: 80000, Position: Software Engineer
//Output: Student Info: Name: Alice Smith, ID: 202, Grade: Junior, Major: Computer Science, GPA: 3.9
console.log("-------------------");

// Adding new properties to the object
employee['bonus'] = 5000; //Adding bonus property using bracket notation
student['minor'] = "Mathematics";
console.log("After Adding New Properties:");
console.log("Employee Bonus (bracket notation):", employee['bonus']); //Output: 5000
console.log("Student Minor (bracket notation):", student['minor']); //Output: Mathematics
console.log("-------------------");

// Deleting properties from the object
delete employee.position; //Deleting position property
delete student.grade; //Deleting grade property
console.log("After Deleting Properties:");
employee.displayInfo();
student.displayInfo();
//Output: Employee Info: Name: John Doe, ID: 101, Department: Engineering, Salary: 80000, Position: undefined
//Output: Student Info: Name: Alice Smith, ID: 202, Grade: undefined, Major: Computer Science, GPA: 3.9
console.log("-------------------");

//inline object type is similar to object literal syntax but the type is defined inline while declaring the variable
let car: { make: string; model: string; year: number; displayInfo: () => string  } = {
    make: "Toyota",
    model: "Camry",
    year: 2020, 
    displayInfo: function(): string {
        return `${this.make} ${this.model} (${this.year})`;  
    }
};

let carInfo = car.displayInfo();
console.log("Car Info:", carInfo);
//Output: Car Info: Toyota Camry (2020)
console.log("-------------------");

let car2: { make: string; model: string; year: number; displayInfo: () => string  } = {
    make: "Honda",
    model: "Civic",
    year: 2021,
    displayInfo: function(): string {
        return `${this.make} ${this.model} (${this.year})`;
    }
};
let car2Info = car2.displayInfo();
console.log("Car 2 Info:", car2Info);
//Output: Car 2 Info: Honda Civic (2021)
console.log("-------------------");

//alias type used to create a custom type for an object
// type alias is created using the 'type' keyword
//syntax: type TypeName = {key1: type1, key2: type2, ...};

type Book = {
    title: string;
    suthor: string;
    pages: number;
    displayInfo: () => string;
};

let book: Book = {
    title: "The Great Gatsby",
    suthor: "F. Scott Fitzgerald",
    pages: 180,
    displayInfo: function(): string {
        return `"${this.title}" by ${this.suthor}, Pages: ${this.pages}`;
    }
};

let bookInfo = book.displayInfo();
console.log("Book Info:", bookInfo);
//Output: Book Info: "The Great Gatsby" by F. Scott Fitzgerald, Pages: 180
console.log("-------------------");

let book2: Book = {
    title: "1984",
    suthor: "George Orwell",
    pages: 328,
    displayInfo: function(): string {
        return `"${this.title}" by ${this.suthor}, Pages: ${this.pages}`;
    }
};

let book2Info = book2.displayInfo();
console.log("Book 2 Info:", book2Info);
//Output: Book 2 Info: "1984" by George Orwell, Pages: 328

for(let key in book){
    console.log(`Key: ${key}, Value: ${book[key as keyof Book]}`);
}
//Output:
//Key: title, Value: The Great Gatsby
//Key: suthor, Value: F. Scott Fitzgerald
//Key: pages, Value: 180
//Key: displayInfo, Value: function(): string { ... }

console.log("-------------------");

//interface is used to define the structure of an object mean to define the shape of an object
//syntax: interface InterfaceName { key1: type1; key2: type2; ...;}
interface Laptop {
    brand: string;
    model: string;
    year: number;
    displayInfo: () => string;
}
let laptop: Laptop = {
    brand: "Apple",
    model: "MacBook Pro",
    year: 2022,
    displayInfo: function(): string {
        return `${this.brand} ${this.model} (${this.year})`;
    }
};

let laptopInfo = laptop.displayInfo();
console.log("Laptop Info:", laptopInfo);

//Output: Laptop Info: Apple MacBook Pro (2022)
console.log("-------------------");
let laptop2: Laptop = {
    brand: "Dell",
    model: "XPS 13",
    year: 2021,
    displayInfo: function(): string {
        return `${this.brand} ${this.model} (${this.year})`;
    }
};

let laptop2Info = laptop2.displayInfo();
console.log("Laptop 2 Info:", laptop2Info); 
//Output: Laptop 2 Info: Dell XPS 13 (2021)
console.log("-------------------");

//class is a blueprint for creating objects with properties and methods
//syntax: class ClassName { properties and methods }
// Creating a class to define the structure of an object
class Smartphone {
    brand: string;
    model: string;
    year: number;
    constructor(brand: string, model: string, year: number) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }   
    displayInfo(): string {
        return `${this.brand} ${this.model} (${this.year})`;
    }
}
// Creating objects using the Smartphone class
let smartphone1 = new Smartphone("Samsung", "Galaxy S21", 2021);
let smartphone2 = new Smartphone("Google", "Pixel 6", 2021);
console.log("Smartphone 1 Info:", smartphone1.displayInfo());
//Output: Smartphone 1 Info: Samsung Galaxy S21 (2021)
console.log("Smartphone 2 Info:", smartphone2.displayInfo());
//Output: Smartphone 2 Info: Google Pixel 6 (2021)
console.log("-------------------");

// Example: Function to demonstrate object manipulation
function demonstrateObjectManipulation(obj: { [key: string]: any }): void {
    console.log("Original Object:", obj);
    
    // Add a new property
    obj.newProperty = "New Value";
    console.log("After adding property:", obj);
    
    // Modify existing property
    if (obj.name) {
        obj.name = obj.name.toUpperCase();
    }
    console.log("After modifying property:", obj);
    
    // Delete a property
    delete obj.newProperty;
    console.log("After deleting property:", obj);
}

let demoObj = { name: "Demo", value: 100, active: true };
demonstrateObjectManipulation(demoObj);
console.log("-------------------");

// intersection types are used to combine multiple types into one
//syntax: type CombinedType = Type1 & Type2 & ...;

type Address = {
    street: string;
    city: string;
    country: string;
};
type Contact = {
    email: string;
    phone: string;
};
type Person = {
    name: string;
    age: number;
} & Address & Contact;
let person: Person = {
    name: "Bob Johnson",
    age: 35,
    street: "123 Main St",
    city: "New York",
    country: "USA",
    email: "mahe@gmail.com",
    phone: "123-456-7890"
};

console.log("Person Info:");
console.log(person);    
//Output: Person Info: { name: 'Bob Johnson', age: 35, street: '123 Main St', city: 'New York', country: 'USA', email: 'mahe@gmail.com', phone: '123-456-7890' }    
console.log("-------------------");

// Example: Function to demonstrate intersection types
function demonstrateIntersectionType(obj: Person): void {
    console.log("Person Details:");
    console.log(`Name: ${obj.name}, Age: ${obj.age}`);
    console.log(`Address: ${obj.street}, ${obj.city}, ${obj.country}`);
    console.log(`Contact: Email - ${obj.email}, Phone - ${obj.phone}`);
}
demonstrateIntersectionType(person);//Output: Person Details: Name: Bob Johnson, Age: 35 Address: 123 Main St, New York, USA Contact: Email - mahe@gmail.com, Phone - 123-456-7890
console.log("-------------------");

//using class

class fullName {
    firstName: string;
    lastName: string
    middleName?: string; //optional property
    getFullName(): string {
        return this.middleName ? `${this.firstName} ${this.middleName} ${this.lastName}` : `${this.firstName} ${this.lastName}`;
    }
    constructor(firstName: string, lastName: string, middleName?: string) {
        this.firstName = firstName;
        this.lastName = lastName;   
        if (middleName) {
            this.middleName = middleName;
        }
    }
}
let person1 = new fullName("John", "Doe");
let person2 = new fullName("Jane", "Smith", "A.");
console.log("Person 1 Full Name:", person1.getFullName());
//Output: Person 1 Full Name: John Doe
console.log("Person 2 Full Name:", person2.getFullName());
//Output: Person 2 Full Name: Jane A. Smith
console.log("-------------------");
   
