/*************************************************************
 * 
 *       ███████╗██╗   ██╗███╗   ██╗████████╗ █████╗ ███████╗
 *       ██╔════╝██║   ██║████╗  ██║╚══██╔══╝██╔══██╗██╔════╝
 *       ███████╗██║   ██║██╔██╗ ██║   ██║   ███████║███████╗
 *       ╚════██║██║   ██║██║╚██╗██║   ██║   ██╔══██║╚════██║
 *       ███████║╚██████╔╝██║ ╚████║   ██║   ██║  ██║███████║
 *       ╚══════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚══════╝
 * 
 *                JAVASCRIPT FUNCTIONS — MASTERFILE
 * 
 **************************************************************
 *  
 *  What is a function?
 *  -------------------
 *  A function is a reusable block of code that performs an action.
 *  
 *  Functions allow:
 *   - Reuse
 *   - Modularity
 *   - Cleaner logic
 *   - Parameters + return values
 *   - Functional programming patterns
 * 
 *************************************************************/


/*******************************************************
 * SECTION 1 — FUNCTION DECLARATION
 *******************************************************/
function greet(name) {
    return `Hello, ${name}`;
}

console.log(greet("David"));   // "Hello, David"



/*******************************************************
 * SECTION 2 — FUNCTION EXPRESSION
 *******************************************************/
const add = function (a, b) {
    return a + b;
};

console.log(add(5, 8));   // 13



/*******************************************************
 * SECTION 3 — ARROW FUNCTIONS
 *******************************************************/

// Basic arrow function
const multiply = (a, b) => a * b;
console.log(multiply(4, 3)); // 12

// Arrow function with body
const square = n => {
    return n * n;
};
console.log(square(6)); // 36



/*******************************************************
 * SECTION 4 — DEFAULT PARAMETERS
 *******************************************************/
function welcome(name = "Anonymous") {
    return `Welcome ${name}`;
}

console.log(welcome());          // "Welcome Anonymous"
console.log(welcome("Sarah"));   // "Welcome Sarah"



/*******************************************************
 * SECTION 5 — REST PARAMETERS
 * (...args turns all arguments into an array)
 *******************************************************/
function sumAll(...nums) {
    let total = 0;
    for (let n of nums) total += n;
    return total;
}

console.log(sumAll(1, 2, 3, 4, 5));   // 15



/*******************************************************
 * SECTION 6 — RETURNING VALUES
 *******************************************************/
function max(a, b) {
    if (a > b) return a;
    return b;
}

console.log(max(7, 3));   // 7



/*******************************************************
 * SECTION 7 — PURE vs IMPURE FUNCTIONS
 *******************************************************/

// PURE: no external changes, same output for same input
function pureAdd(a, b) {
    return a + b;
}

// IMPURE: modifies external variable
let counter = 0;
function impureIncrement() {
    counter++;
}

console.log(pureAdd(1, 2));   // 3
impureIncrement();
console.log(counter);         // 1



/*******************************************************
 * SECTION 8 — HIGHER-ORDER FUNCTIONS (HOF)
 * Functions that take other functions OR return them
 *******************************************************/
function applyTwice(fn, value) {
    return fn(fn(value));
}

const double = x => x * 2;

console.log(applyTwice(double, 5));   // 20



/*******************************************************
 * SECTION 9 — CALLBACK FUNCTIONS
 *******************************************************/
function fetchUser(callback) {
    const user = { name: "John", age: 30 };
    callback(user);
}

fetchUser((u) => {
    console.log("User received:", u);
});



/*******************************************************
 * SECTION 10 — FUNCTIONS WITH LOOPS
 *******************************************************/
function countEven(numbers) {
    let count = 0;
    for (let n of numbers) {
        if (n % 2 === 0) count++;
    }
    return count;
}

console.log(countEven([1,2,3,4,5,6]));   // 3



/*******************************************************
 * SECTION 11 — FUNCTIONS WITH ARRAYS
 *******************************************************/
function filterAbove20(arr) {
    return arr.filter(n => n > 20);
}

console.log(filterAbove20([10, 25, 40])); // [25, 40]



/*******************************************************
 * SECTION 12 — FUNCTIONS WITH OBJECTS
 *******************************************************/
function getFullName(user) {
    return `${user.first} ${user.last}`;
}

console.log(getFullName({ first: "David", last: "Eze" }));



/*******************************************************
 * SECTION 13 — FUNCTIONS + OPERATORS
 *******************************************************/
function increment(x) {
    return x + 1;     // + operator
}

function power(base, exp) {
    return base ** exp;   // exponent operator
}

console.log(increment(10));   // 11
console.log(power(2, 5));     // 32



/*******************************************************
 * SECTION 14 — FUNCTIONS INSIDE OBJECTS
 *******************************************************/
const calculator = {
    a: 10,

    add(x) {
        return this.a + x;
    },

    multiply(x) {
        return this.a * x;
    }
};

console.log(calculator.add(5));      // 15
console.log(calculator.multiply(3)); // 30



/*******************************************************
 * SECTION 15 — FUNCTIONS INSIDE CLASSES
 *******************************************************/
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    describe() {
        return `${this.name} is ${this.age} years old.`;
    }
}

const p1 = new Person("David", 22);
console.log(p1.describe());



/*******************************************************
 * SECTION 16 — IMMEDIATELY INVOKED FUNCTION (IIFE)
 *******************************************************/
(function () {
    console.log("IIFE executed immediately!");
})();



/*******************************************************
 * SECTION 17 — CLOSURES (FUNCTION REMEMBERS OUTER VALUES)
 *******************************************************/
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counterFn = createCounter();
console.log(counterFn()); // 1
console.log(counterFn()); // 2
console.log(counterFn()); // 3



/*******************************************************
 * SECTION 18 — RECURSION (FUNCTION CALLS ITSELF)
 *******************************************************/
function factorial(n) {
    if (n === 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5));   // 120



/*******************************************************
 * SECTION 19 — CONSTRUCTOR FUNCTIONS
 *******************************************************/
function Car(brand, year) {
    this.brand = brand;
    this.year = year;
}

Car.prototype.info = function () {
    return `${this.brand} from ${this.year}`;
};

const c1 = new Car("Toyota", 2020);
console.log(c1.info());



/*******************************************************
 * SECTION 20 — FUNCTION CHAINING
 *******************************************************/
function chain(x) {
    return {
        add(y) {
            x += y;
            return this;
        },
        multiply(z) {
            x *= z;
            return this;
        },
        result() {
            return x;
        }
    };
}

console.log(chain(5).add(3).multiply(2).result());  // 16



/*******************************************************
 * SECTION 21 — FUNCTIONS RETURNING FUNCTIONS
 *******************************************************/
function makeMultiplier(n) {
    return function (x) {
        return x * n;
    };
}

const times3 = makeMultiplier(3);
console.log(times3(10));    // 30



/*******************************************************
 * END OF JAVASCRIPT FUNCTIONS MASTERFILE
 *******************************************************/
