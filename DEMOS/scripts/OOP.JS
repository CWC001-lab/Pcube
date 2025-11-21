/************************************************************
 *  JAVASCRIPT OOP MASTERFILE (MEDIUM DEPTH)
 * ----------------------------------------------------------
 *  This file covers:
 *   ✔ Class syntax
 *   ✔ Constructors
 *   ✔ Instance methods
 *   ✔ Static methods
 *   ✔ Inheritance (extends)
 *   ✔ super() keyword
 *   ✔ Polymorphism
 *   ✔ Encapsulation (private fields)
 *   ✔ Abstraction (public API)
 *   ✔ Getters & Setters
 *   ✔ Composition
 *   ✔ Arrays inside classes
 *   ✔ Objects inside classes
 *   ✔ Using operators, loops, and conditionals in OOP
 ************************************************************/



/************************************************************
 * 1. BASIC CLASS — THE BLUEPRINT OF OBJECTS
 ************************************************************/
class Person {
    // Constructor: runs when "new Person()" is created
    constructor(name, age) {
        this.name = name;  // instance property
        this.age = age;    // instance property
    }

    // Instance method
    greet() {
        return `Hello, I'm ${this.name}`;
    }
}

const p1 = new Person("David", 26);
console.log(p1.greet());



/************************************************************
 * 2. USING OPERATORS INSIDE CLASSES
 ************************************************************/
class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        this.count++;           // ++ operator
    }

    add(value) {
        this.count += value;    // += operator
    }
}

const c = new Counter();
c.increment();
c.add(5);
console.log(c.count); // 6



/************************************************************
 * 3. USING CONDITIONALS IN CLASSES
 ************************************************************/
class AgeChecker {
    constructor(age) {
        this.age = age;
    }

    isAdult() {
        return this.age >= 18 ? "Adult" : "Minor";
    }
}

console.log(new AgeChecker(20).isAdult()); // Adult



/************************************************************
 * 4. STATIC METHODS
 * ----------------------------------------------------------
 *  - Belong to the class itself, NOT the instance.
 *  - Called like: ClassName.method()
 ************************************************************/
class MathTools {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathTools.add(10, 20));   // 30



/************************************************************
 * 5. INHERITANCE — "extends"
 * ----------------------------------------------------------
 *  Allows a class to inherit properties/methods from another.
 ************************************************************/
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return `${this.name} makes a sound.`;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);          // calls parent constructor
        this.breed = breed;
    }

    speak() {
        return `${this.name} barks!`; // polymorphism
    }
}

const d = new Dog("Max", "Labrador");
console.log(d.speak());



/************************************************************
 * 6. POLYMORPHISM — Same method name, different behavior
 ************************************************************/
class Bird extends Animal {
    speak() {
        return `${this.name} chirps!`;
    }
}

const pets = [
    new Dog("Buddy", "Husky"),
    new Bird("Tweety")
];

// Same method name, different results
pets.forEach(pet => console.log(pet.speak()));



/************************************************************
 * 7. ENCAPSULATION — PRIVATE FIELDS (#field)
 ************************************************************/
class BankAccount {
    #balance = 0;  // private property cannot be accessed outside

    deposit(amount) {
        if (amount > 0) this.#balance += amount;
    }

    withdraw(amount) {
        if (amount <= this.#balance) this.#balance -= amount;
    }

    getBalance() {
        return this.#balance;
    }
}

const acc = new BankAccount();
acc.deposit(1000);
acc.withdraw(300);
console.log(acc.getBalance()); // 700
// acc.#balance ❌ ERROR — cannot access private field



/************************************************************
 * 8. GETTERS & SETTERS — Controlled property access
 ************************************************************/
class Temperature {
    constructor(celsius) {
        this._celsius = celsius;
    }

    get fahrenheit() {
        return this._celsius * 1.8 + 32;
    }

    set fahrenheit(value) {
        this._celsius = (value - 32) / 1.8;
    }
}

const t = new Temperature(0);
console.log(t.fahrenheit);  // 32 °F
t.fahrenheit = 212;         // convert FAR → CEL
console.log(t._celsius);    // 100 °C



/************************************************************
 * 9. ABSTRACTION — Hiding internal complexity
 ************************************************************/
class Engine {
    start() {
        return "Engine started...";
    }
}

class Car {
    constructor(model) {
        this.model = model;
        this.engine = new Engine(); // composition inside class
    }

    startCar() {
        return `${this.engine.start()} Car ready.`;
    }
}

console.log(new Car("Toyota").startCar());



/************************************************************
 * 10. ARRAYS INSIDE CLASSES
 ************************************************************/
class TodoList {
    constructor() {
        this.tasks = [];       // array inside class
    }

    addTask(task) {
        this.tasks.push(task);
    }

    removeTask(task) {
        this.tasks = this.tasks.filter(t => t !== task);
    }

    listTasks() {
        return this.tasks;
    }
}

const todos = new TodoList();
todos.addTask("Learn JS");
todos.addTask("Build App");
todos.removeTask("Learn JS");
console.log(todos.listTasks());



/************************************************************
 * 11. OBJECTS INSIDE CLASSES
 ************************************************************/
class User {
    constructor(name, role) {
        this.profile = { name, role }; // object inside class
    }

    promote(newRole) {
        this.profile.role = newRole;
    }
}

const u = new User("David", "Student");
u.promote("Developer");
console.log(u.profile);



/************************************************************
 * 12. LOOPING INSIDE CLASS METHODS
 ************************************************************/
class ScoreManager {
    constructor() {
        this.scores = [10, 20, 30, 40];
    }

    total() {
        let sum = 0;

        for (let score of this.scores) {
            sum += score;   // using operator inside loop
        }

        return sum;
    }
}

console.log(new ScoreManager().total()); // 100



/************************************************************
 * 13. COMPOSITION (HAS-A Relationship)
 * ----------------------------------------------------------
 *  A more powerful alternative to inheritance.
 ************************************************************/
class CPU {
    process() {
        return "Processing...";
    }
}

class RAM {
    load() {
        return "Loading...";
    }
}

class Computer {
    constructor() {
        this.cpu = new CPU();
        this.ram = new RAM();
    }

    run() {
        return `${this.cpu.process()} | ${this.ram.load()}`;
    }
}

console.log(new Computer().run());



/************************************************************
 * 14. OOP REAL-WORLD EXAMPLE
 ************************************************************/
class Product {
    constructor(name, price, qty) {
        this.name = name;
        this.price = price;
        this.qty = qty;
    }

    totalCost() {
        return this.price * this.qty; // operator
    }
}

class Cart {
    constructor() {
        this.items = []; // array of Product objects
    }

    addProduct(product) {
        this.items.push(product);
    }

    checkout() {
        let sum = 0;

        for (let item of this.items) {
            sum += item.totalCost(); // OOP + operators + loops
        }

        return `Total payment: ₦${sum}`;
    }
}

const shoppingCart = new Cart();
shoppingCart.addProduct(new Product("Laptop", 500000, 1));
shoppingCart.addProduct(new Product("Mouse", 5000, 2));

console.log(shoppingCart.checkout());
