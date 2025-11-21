/*************************************************************
 * 
 *                JAVASCRIPT METHODS — MASTERFILE
 * 
 **************************************************************
 * 
 *  WHAT IS A METHOD?
 *  -----------------
 *  A method is a function that belongs to:
 *  - an object
 *  - a class
 *  - or created inline in a data structure
 *
 *  JavaScript Methods Types:
 * 
 *  1. Object Methods
 *  2. Class Methods
 *  3. Static Methods
 *  4. Prototype Methods
 *  5. Array Methods (built-in)
 *  6. String Methods (built-in)
 *  7. Arrow Function Methods vs Regular Methods
 *  8. Method chaining
 * 
 *************************************************************/


/*******************************************************
 * 
 *  SECTION 1 — BASIC METHOD SYNTAX (OBJECT LITERALS)
 * 
 *******************************************************/

const person = {
    name: "David",

    // Basic method
    greet() {
        return `Hello, I am ${this.name}`;
    },

    // Method using parameters
    setName(newName) {
        this.name = newName;
    },

    // Method using conditionals
    isLongName() {
        return this.name.length > 5;
    }
};

console.log(person.greet());         // "Hello, I am David"
person.setName("Christopher");
console.log(person.greet());         // "Hello, I am Christopher"
console.log(person.isLongName());    // true



/*******************************************************
 * 
 *  SECTION 2 — METHODS IN CLASSES
 * 
 *******************************************************/

class Animal {

    constructor(type) {
        this.type = type;
    }

    // Regular class method
    speak() {
        return `${this.type} makes a sound`;
    }

    // Method with condition
    isCat() {
        return this.type.toLowerCase() === "cat";
    }
}

const a1 = new Animal("Dog");
console.log(a1.speak());
console.log(a1.isCat());



/*******************************************************
 * 
 *  SECTION 3 — STATIC METHODS
 *  (Used WITHOUT creating an object)
 * 
 *******************************************************/

class MathTools {

    static add(a, b) {
        return a + b;
    }

    static multiply(a, b) {
        return a * b;
    }
}

console.log(MathTools.add(5, 10));          // 15
console.log(MathTools.multiply(4, 7));      // 28



/*******************************************************
 * 
 *  SECTION 4 — METHODS USING ARRAYS
 * 
 *******************************************************/

const scores = {
    list: [10, 20, 30, 40],

    // Sum using loops
    sum() {
        let total = 0;
        for (let n of this.list) total += n;
        return total;
    },

    // Filter using array method
    above20() {
        return this.list.filter(n => n > 20);
    }
};

console.log(scores.sum());          // 100
console.log(scores.above20());      // [30, 40]



/*******************************************************
 * 
 *  SECTION 5 — METHODS USING OBJECTS
 * 
 *******************************************************/

const bankAccount = {
    balance: 0,

    deposit(amount) {
        this.balance += amount;
        return this;    // enables chaining
    },

    withdraw(amount) {
        this.balance -= amount;
        return this;    // enables chaining
    },

    getBalance() {
        return this.balance;
    }
};

// Method Chaining
bankAccount
    .deposit(500)
    .withdraw(200)
    .deposit(50);

console.log(bankAccount.getBalance());   // 350



/*******************************************************
 * 
 *  SECTION 6 — ARROW FUNCTION METHODS
 * 
 *  Arrow functions do NOT bind "this"
 * 
 *******************************************************/

const car = {
    brand: "Toyota",

    // This works (regular method)
    getBrand() {
        return this.brand;
    },

    // Arrow function method — BAD for "this"
    getBrandWrong: () => {
        return this.brand; // undefined in most cases
    }
};

console.log(car.getBrand());        // "Toyota"
console.log(car.getBrandWrong());   // undefined



/*******************************************************
 * 
 *  SECTION 7 — METHODS WITH LOOPS & CONDITIONS
 * 
 *******************************************************/

const grades = {
    list: [45, 80, 90, 55, 30],

    passCount() {
        let count = 0;
        for (let g of this.list) {
            if (g >= 50) count++;
        }
        return count;
    },

    highest() {
        let max = this.list[0];
        for (let g of this.list) {
            if (g > max) max = g;
        }
        return max;
    }
};

console.log(grades.passCount());     // 3
console.log(grades.highest());       // 90



/*******************************************************
 * 
 *  SECTION 8 — METHODS WITH OPERATORS
 * 
 *******************************************************/

const calculator = {
    value: 10,

    add(x) {
        this.value += x;   // += operator
        return this;
    },

    multiply(x) {
        this.value *= x;   // *= operator
        return this;
    },

    reset() {
        this.value = 0;
        return this;
    }
};

calculator.add(5).multiply(3);
console.log(calculator.value);   // 45



/*******************************************************
 * 
 *  SECTION 9 — METHODS INSIDE FUNCTIONS
 * 
 *******************************************************/

function createUser(username) {
    return {
        username,

        sayHello() {
            return `Hello ${this.username}`;
        }
    };
}

const u1 = createUser("David");
console.log(u1.sayHello());



/*******************************************************
 * 
 *  SECTION 10 — PROTOTYPE METHODS
 * 
 *******************************************************/

function Book(title) {
    this.title = title;
}

// Adding method using prototype
Book.prototype.describe = function () {
    return `This book is titled "${this.title}"`;
};

const b1 = new Book("JS Mastery");
console.log(b1.describe());



/*******************************************************
 * 
 *  SECTION 11 — METHOD CHAINING (DETAILED)
 * 
 *******************************************************/

class ChainExample {
    constructor(x) {
        this.x = x;
    }

    inc() {
        this.x++;
        return this;
    }

    double() {
        this.x *= 2;
        return this;
    }

    show() {
        return this.x;
    }
}

const chain = new ChainExample(5)
    .inc()
    .double()
    .inc();

console.log(chain.show());     // 13



/*******************************************************
 * END OF JAVASCRIPT METHODS MASTERFILE
 *******************************************************/
