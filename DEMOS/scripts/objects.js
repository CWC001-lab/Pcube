/************************************************************
 *  JAVASCRIPT OBJECTS — FULL CONCEPTS (MEDIUM DEPTH FILE)
 * ----------------------------------------------------------
 *  This file covers:
 *   ✔ Object creation methods
 *   ✔ Object literals
 *   ✔ Nested objects
 *   ✔ Adding, updating, deleting properties
 *   ✔ Accessing properties (dot + bracket)
 *   ✔ Methods & “this” keyword
 *   ✔ Object.freeze, Object.seal
 *   ✔ Object destructuring
 *   ✔ Spread operator with objects
 *   ✔ Looping through objects
 *   ✔ Using arrays in objects
 *   ✔ Using conditionals with objects
 *   ✔ Using operators on object properties
 *   ✔ Classes (object blueprints)
 ************************************************************/


/************************************************************
 * 1. OBJECT CREATION USING LITERAL SYNTAX
 ************************************************************/
const person = {
    name: "David",
    age: 25,
    nationality: "Nigerian",
    isStudent: true,
    hobbies: ["coding", "gaming", "music"],  // array inside object

    // Object method (function inside object)
    greet() {
        return `Hello, my name is ${this.name}`;
    }
};

console.log(person.greet()); // Using object method


/************************************************************
 * 2. ACCESSING OBJECT PROPERTIES
 * ----------------------------------------------------------
 *   Dot notation: object.property
 *   Bracket notation: object["property"]
 ************************************************************/
console.log(person.name);            // Dot → David
console.log(person["age"]);          // Bracket → 25

// Bracket notation allows dynamic keys:
let key = "nationality";
console.log(person[key]);            // Nigerian


/************************************************************
 * 3. MODIFYING OBJECT PROPERTIES
 ************************************************************/
person.age = 26;               // Update
person.country = "Nigeria";    // Add new property
delete person.isStudent;       // Delete a property

console.log(person);


/************************************************************
 * 4. NESTED OBJECTS
 ************************************************************/
const school = {
    name: "Aptech",
    address: {
        street: "Tech Road",
        city: "Ibadan",
        country: "Nigeria"
    },
    departments: {
        science: ["Physics", "Chemistry", "Biology"],
        arts: ["History", "Music"]
    }
};

console.log(school.address.city);         // Ibadan
console.log(school.departments.science);  // ["Physics","Chemistry","Biology"]


/************************************************************
 * 5. USING OPERATORS WITH OBJECT PROPERTIES
 ************************************************************/
let car = {
    brand: "Toyota",
    year: 2020,
    mileage: 50000,
};

// Arithmetic operators
car.mileage += 150;    // += → 50150
car.year -= 1;         // -= → 2019

// Comparison operators
console.log(car.year > 2015);      // true

// Logical operators
if (car.mileage < 100000 && car.year > 2010) {
    console.log("Car is in good condition.");
}

// Ternary operator with object
car.status = car.mileage > 80000 ? "Used" : "Fresh";
console.log(car);


/************************************************************
 * 6. CONDITIONALSE WITH OBJECTS
 ************************************************************/
if (person.age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Checking if a property exists
if ("country" in person) {
    console.log("Country is defined");
}


/************************************************************
 * 7. LOOPING THROUGH OBJECTS
 ************************************************************/

// FOR…IN → loops over keys
for (let key in person) {
    console.log(key, ":", person[key]);
}

// GETTING ALL KEYS
console.log(Object.keys(person));

// GETTING ALL VALUES
console.log(Object.values(person));

// GETTING KEY-VALUE PAIRS
console.log(Object.entries(person));

Object.entries(person).forEach(([key, value]) => {
    console.log(`${key} → ${value}`);
});


/************************************************************
 * 8. SPREAD OPERATOR ON OBJECTS
 ************************************************************/
const student = {
    ...person,         // spreads all properties of person
    course: "ADSE"
};

console.log(student);


/************************************************************
 * 9. OBJECT DESTRUCTURING
 ************************************************************/
const { name, age, nationality } = person;

console.log(name);         // David
console.log(age);          // 26
console.log(nationality);  // Nigerian

// Destructuring nested object
const { address: { city } } = school;
console.log(city); // Ibadan


/************************************************************
 * 10. FREEZING AND SEALING OBJECTS
 ************************************************************/

// Object.freeze → cannot change anything
const frozenObj = Object.freeze({ x: 10, y: 20 });
// frozenObj.x = 100; ❌ NO EFFECT

// Object.seal → can update, but cannot add/remove properties
const sealedObj = Object.seal({ a: 1, b: 2 });
sealedObj.a = 99;          // ✔ allowed
// sealedObj.c = 3; ❌ NOT allowed



/************************************************************
 * 11. OBJECTS WITH ARRAYS + MANIPULATION
 ************************************************************/
const library = {
    books: ["Harry Potter", "Dune", "1984"],
    addBook(bookName) {
        this.books.push(bookName); // method manipulating array
    },
    removeBook(bookName) {
        this.books = this.books.filter(b => b !== bookName);
    }
};

library.addBook("The Hobbit");
library.removeBook("1984");
console.log(library.books);



/************************************************************
 * 12. OBJECTS INSIDE ARRAYS
 ************************************************************/
const users = [
    { id: 1, name: "David", active: true },
    { id: 2, name: "Sarah", active: false },
    { id: 3, name: "John", active: true },
];

// Loop through array of objects
users.forEach(user => {
    console.log(user.name, user.active ? "Active" : "Inactive");
});

// Filter active users
const activeUsers = users.filter(user => user.active);
console.log(activeUsers);



/************************************************************
 * 13. USING LOOPS, OPERATORS & CONDITIONALSE WITH OBJECT ARRAYS
 ************************************************************/
for (let user of users) {
    if (user.active && user.id > 1) {
        console.log(`${user.name} is active and ID > 1`);
    }
}



/************************************************************
 * 14. OBJECT METHODS + USING "this"
 ************************************************************/
const calculator = {
    number: 10,
    double() {
        this.number *= 2; // multiply property using "this"
    },
    reset() {
        this.number = 10;
    }
};

calculator.double();
console.log(calculator.number); // 20
calculator.reset();
console.log(calculator.number); // 10



/************************************************************
 * 15. CLASSES (OBJECT BLUEPRINTS)
 ************************************************************/

class Animal {
    constructor(name, species, age) {
        this.name = name;
        this.species = species;
        this.age = age;
    }

    speak() {
        return `${this.name} the ${this.species} makes a sound.`;
    }

    isAdult() {
        return this.age >= 2 ? "Adult" : "Young";
    }
}

const dog = new Animal("Max", "Dog", 3);
console.log(dog.speak());
console.log(dog.isAdult());



/************************************************************
 * 16. CLASS EXTENDING ANOTHER CLASS (OOP INHERITANCE)
 ************************************************************/
class Dog extends Animal {
    constructor(name, age, breed) {
        super(name, "Dog", age); // call parent constructor
        this.breed = breed;
    }

    speak() {
        return `${this.name} barks!`;
    }
}

const puppy = new Dog("Buddy", 1, "Labrador");
console.log(puppy.speak());
console.log(puppy.isAdult());
