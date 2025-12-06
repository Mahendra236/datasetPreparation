//Class in TypeScript is a blueprint for creating objects with specific properties and methods.
//Classes help in organizing code, promoting reusability, and implementing object-oriented programming concepts like encapsulation, inheritance, and polymorphism.
// Syntax:
// class ClassName {
//     // properties
//     property1: type;
//     property2: type;
//
// 
//     // constructor   
//     constructor(parameter1: type, parameter2: type) {
//         this.property1 = parameter1;
//         this.property2 = parameter2;
//     }
//     // methods
//     method1(): returnType {
//         // method body
//     }
//     method2(): returnType {
//         // method body
//     }
// }
// Here is an example:
console.log("Class Demo:");
console.log("-------------------");

class Person {//person is the name of the class
    name: string;//property name of type string
    age: number;//property age of type number
    constructor(name: string, age: number) {//constructor with parameters name and age
        this.name = name;
        this.age = age;
    }
    greet(): void {//method greet with return type void
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);//logging the greeting message
    }
}

let person1 = new Person("Alice", 30);//creating an instance of Person class
person1.greet();//Output: Hello, my name is Alice and I am 30 years old.
let person2 = new Person("Bob", 25);//creating another instance of Person class
person2.greet();
//Output: Hello, my name is Bob and I am 25 years old.
console.log("-------------------");

// CLASS With ReadOnly Property
//readonly properties can only be assigned during declaration or within the constructor of the class. Once assigned, their values cannot be changed.
class Car {//car is the name of the class
    readonly make: string;//readonly property make of type string
    readonly model: string;//readonly property model of type string
    constructor(make: string, model: string) {//constructor with parameters make and model
        this.make = make;
        this.model = model;
    }
    displayInfo(): void {//method displayInfo with return type void
        console.log(`Car Make: ${this.make}, Model: ${this.model}`);//logging the car information
    }
}

let car1 = new Car("Toyota", "Camry");//creating an instance of Car class
car1.displayInfo();//Output: Car Make: Toyota, Model: Camry
//car1.make = "Honda"; // Error: Cannot assign to 'make' because it is a read-only property
console.log("-------------------");

//optional properties in class mean that a property may or may not be present in an instance of the class.
class Book {//book is the name of the class
    title: string;//property title of type string
    author?: string;//optional property author of type string
    constructor(title: string, author?: string) {//constructor with parameters title and optional author
        this.title = title;
        this.author = author;
    }
    displayInfo(): void {//method displayInfo with return type void
        if (this.author) {
            console.log(`Book Title: ${this.title}, Author: ${this.author}`);//logging the book information with author
        }
        else {
            console.log(`Book Title: ${this.title}, Author: Unknown`);//logging the book information without author
        }
    }
}
let book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald");//creating an instance of Book class with author
book1.displayInfo();
//Output: Book Title: The Great Gatsby, Author: F. Scott Fitzgerald
let book2 = new Book("1984");//creating another instance of Book class without author
book2.displayInfo();
//Output: Book Title: 1984, Author: Unknown
console.log("-------------------");

//static variables and methods in class belong to the class itself rather than to any specific instance of the class.
class MathUtil {//MathUtil is the name of the class
    static PI: number = 3.14159;//static variable PI of type number
    static calculateCircumference(radius: number): number {//static method calculateCircumference with return type number
        return 2 * MathUtil.PI * radius;//calculating the circumference using the static variable PI
    }
}

let radius: number = 5;
let circumference = MathUtil.calculateCircumference(radius);//calling the static method without creating an instance of the class
console.log(`Circumference of circle with radius ${radius} is ${circumference}`);
//Output: Circumference of circle with radius 5 is 31.4159
console.log("-------------------");

// Example: Class with Inheritance
class Animal {//Animal is the base class
    name: string;//property name of type string
    constructor(name: string) {//constructor with parameter name
        this.name = name;
    }
    makeSound(): void {//method makeSound with return type void
        console.log(`${this.name} makes a sound.`);//logging the sound message
    }
}
class Dog extends Animal {//Dog is the derived class that extends Animal
    constructor(name: string) {//constructor with parameter name
        super(name);//calling the constructor of the base class
    }
    makeSound(): void {//overriding the method makeSound with return type void
        console.log(`${this.name} barks.`);//logging the bark message
    }
}

let animal = new Animal("Generic Animal");
animal.makeSound();//Output: Generic Animal makes a sound.
let dog = new Dog("Buddy");
dog.makeSound();//Output: Buddy barks.
console.log("-------------------");

// Example: Class with Getters and Setters
class Rectangle {//Rectangle is the name of the class
    private _width: number;//private property _width of type number
    private _height: number;//private property _height of type number
    constructor(width: number, height: number) {//constructor with parameters width and height
        this._width = width;
        this._height = height;
    }
    get width(): number {//getter for width with return type number
        return this._width;
    }
    set width(value: number) {//setter for width
        if (value > 0) {
            this._width = value;//setting the width if value is positive
        }
    }
    get height(): number {//getter for height with return type number
        return this._height;
    }
    set height(value: number) {//setter for height
        if (value > 0) {
            this._height = value;//setting the height if value is positive
        }

    }
    getArea(): number {//method getArea with return type number
        return this._width * this._height;//calculating the area of the rectangle
    }
}

let rectangle = new Rectangle(10, 5);
console.log(`Width: ${rectangle.width}, Height: ${rectangle.height}`);//Output: Width: 10, Height: 5
console.log(`Area: ${rectangle.getArea()}`);//Output: Area: 50
rectangle.width = 15;
rectangle.height = 10;
console.log(`Updated Width: ${rectangle.width}, Updated Height: ${rectangle.height}`);//Output: Updated Width: 15, Updated Height: 10
console.log(`Updated Area: ${rectangle.getArea()}`);

//Output: Updated Area: 150
console.log("-------------------");

// Example: Class with Access Modifiers
class BankAccount {//BankAccount is the name of the class
    private accountNumber: string;//private property accountNumber of type string
    protected balance: number;//protected property balance of type number
    constructor(accountNumber: string, initialBalance: number) {//constructor with parameters accountNumber and initialBalance
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }
    deposit(amount: number): void {//method deposit with return type void
        if (amount > 0) {
            this.balance += amount;//adding the amount to balance if it is positive
            console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);//logging the deposit message
        }

    }   
    withdraw(amount: number): void {//method withdraw with return type void
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;//subtracting the amount from balance if it is positive and less than or equal to balance
            console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);//logging the withdraw message
        }
        else {
            console.log("Insufficient balance or invalid amount.");//logging the error message
        }
    }
    getBalance(): number {//method getBalance with return type number
        return this.balance;//returning the balance
    }

}
let account = new BankAccount("123456789", 1000);//creating an instance of BankAccount class
account.deposit(500);//calling the deposit method
account.withdraw(200);//calling the withdraw method
console.log(`Current Balance: ${account.getBalance()}`);//Output: Current Balance: 1300
//account.accountNumber = "987654321"; // Error: Property 'accountNumber' is private and only accessible within class 'BankAccount'.
//console.log(account.balance); // Error: Property 'balance' is protected and only accessible within class 'BankAccount' and its subclasses.
console.log("-------------------");

//startic methods and properties can be accessed without creating an instance of the class.
class student {//student is the name of the class
    static schoolName: string = "ABC High School";//static property schoolName of type string
    static getSchoolInfo(): string {//static method getSchoolInfo with return type string
        return `School Name: ${student.schoolName}`;//returning the school information using the static property
    }
}

console.log(student.getSchoolInfo());
//Output: School Name: ABC High School
console.log("-------------------");
// Example: Class with Method Overriding
class Vehicle {//Vehicle is the base class
    move(): void {//method move with return type void
        console.log("The vehicle is moving.");//logging the move message
    }
}
class Car2 extends Vehicle {//Car2 is the derived class that extends Vehicle
    move(): void {//overriding the method move with return type void
        console.log("The car is driving.");//logging the driving message
    }
}
let vehicle = new Vehicle();
vehicle.move();//Output: The vehicle is moving.
let car2 = new Car2();
car2.move();    //Output: The car is driving.
console.log("-------------------");

// method with static keyword can be called without creating an instance of the class.
class employee {//employee is the name of the class
    static companyName: string = "XYZ Corporation";//static property companyName of type string
    static getCompanyInfo(): string {//static method getCompanyInfo with return type string
        return `Company Name: ${employee.companyName}`;//returning the company information using the static property
    }
}

console.log(employee.getCompanyInfo());
//Output: Company Name: XYZ Corporation
console.log("-------------------");
// Example: Class with Constructor Overloading
class Point {//Point is the name of the class
    x: number;//property x of type number
    y: number;//property y of type number
    constructor();
    constructor(x: number, y: number);
    constructor(x?: number, y?: number) {//constructor with optional parameters x and y
        this.x = x || 0;//setting x to the provided value or 0 if undefined
        this.y = y || 0;//setting y to the provided value or 0 if undefined
    }
    display(): void {//method display with return type void
        console.log(`Point Coordinates: (${this.x}, ${this.y})`);//logging the point coordinates
    }
}
let point1 = new Point();//creating an instance of Point class using default constructor
point1.display();//Output: Point Coordinates: (0, 0)
let point2 = new Point(5, 10);//creating another instance of Point class using parameterized constructor
point2.display();//Output: Point Coordinates: (5, 10)
console.log("-------------------");
