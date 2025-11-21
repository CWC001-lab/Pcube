/************************************************************
 *  JAVASCRIPT CLASSES MASTERFILE
 * ----------------------------------------------------------
 *  Covers (practical only):
 *   ✔ Class creation & constructors
 *   ✔ Public fields / class fields
 *   ✔ Private fields (#)
 *   ✔ Instance methods
 *   ✔ Static methods & properties
 *   ✔ Getters & setters
 *   ✔ Inheritance (extends) & super()
 *   ✔ Method overriding (polymorphism - practical)
 *   ✔ Composition (objects/arrays inside classes)
 *   ✔ Encapsulation (practical usage of private fields)
 *   ✔ Using operators inside classes (+, -, *, /, %, +=, &&, ||, ?:)
 *   ✔ Conditionals inside methods
 *   ✔ Loops inside methods (for, for..of, while)
 *   ✔ Classes used inside functions and other classes
 *   ✔ Real-world examples (Cart, BankAccount, Logger, Factory)
 ************************************************************/



/************************************************************
 * 1. BASIC CLASS & CONSTRUCTOR
 ************************************************************/

// Define a simple class Person with constructor and method
class Person {
  constructor(name, age) {
    this.name = name; // public field
    this.age = age;   // public field
  }

  greet() {
    // instance method uses 'this' to access instance data
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  }
}

const p = new Person("Aisha", 28);
console.log(p.greet()); // Hi, I'm Aisha and I'm 28 years old.



/************************************************************
 * 2. CLASS FIELDS (PUBLIC) & DEFAULTS
 ************************************************************/

class Rectangle {
  width = 1;   // public field with default
  height = 1;  // public field with default

  constructor(w = 1, h = 1) {
    this.width = w;
    this.height = h;
  }

  area() {
    return this.width * this.height; // operator *
  }

  scale(factor) {
    this.width *= factor;  // operator *=
    this.height *= factor;
    return this;
  }
}

const rect = new Rectangle(4, 5);
console.log("area:", rect.area()); // 20
rect.scale(2);
console.log("scaled area:", rect.area()); // 80



/************************************************************
 * 3. PRIVATE FIELDS (#) — ENCLOSED STATE (practical)
 ************************************************************/

class Counter {
  #value = 0; // private field, not accessible outside

  constructor(start = 0) {
    this.#value = start;
  }

  increment() {
    this.#value++;
    return this.#value;
  }

  decrement() {
    this.#value--;
    return this.#value;
  }

  getValue() {
    return this.#value;
  }
}

const counter = new Counter(5);
console.log(counter.increment()); // 6
console.log(counter.getValue());  // 6
// console.log(counter.#value); // SyntaxError if attempted — private



/************************************************************
 * 4. GETTERS & SETTERS (controlled access)
 ************************************************************/

class Temperature {
  #celsius = 0;

  constructor(celsius = 0) {
    this.#celsius = celsius;
  }

  get celsius() {
    return this.#celsius;
  }

  set celsius(value) {
    if (typeof value !== "number") throw new TypeError("Temperature must be numeric");
    this.#celsius = value;
  }

  get fahrenheit() {
    return this.#celsius * 1.8 + 32;
  }

  set fahrenheit(f) {
    this.#celsius = (f - 32) / 1.8;
  }
}

const t1 = new Temperature(25);
console.log(t1.fahrenheit); // 77
t1.fahrenheit = 212;
console.log(t1.celsius); // 100



/************************************************************
 * 5. STATIC METHODS & PROPERTIES (class-level utilities)
 ************************************************************/

class MathUtil {
  static PI = 3.141592653589793;

  static areaOfCircle(radius) {
    return MathUtil.PI * radius * radius; // static property used
  }
}

console.log(MathUtil.areaOfCircle(3)); // 28.274333882308138



/************************************************************
 * 6. INHERITANCE — extends + super()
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
    super(name); // call parent constructor
    this.breed = breed;
  }

  // override speak (practical polymorphism)
  speak() {
    return `${this.name} barks (${this.breed}).`;
  }

  fetch(item) {
    return `${this.name} fetched ${item}.`;
  }
}

const rover = new Dog("Rover", "Beagle");
console.log(rover.speak()); // Rover barks (Beagle).
console.log(rover.fetch("stick"));



/************************************************************
 * 7. POLYMORPHISM (practical) — same method different behavior
 ************************************************************/

class Cat extends Animal {
  speak() {
    return `${this.name} meows.`;
  }
}

const animals = [new Dog("Rex", "Bulldog"), new Cat("Whiskers")];

for (const a of animals) {
  // call speak() regardless of concrete class — each implements its own
  console.log(a.speak());
}



/************************************************************
 * 8. METHOD CHAINING (return this)
 ************************************************************/

class Builder {
  value = 0;

  add(n) {
    this.value += n;
    return this;
  }

  multiply(n) {
    this.value *= n;
    return this;
  }

  result() {
    return this.value;
  }
}

const chain = new Builder().add(5).multiply(3).add(2);
console.log(chain.result()); // (0+5)*3+2 = 17



/************************************************************
 * 9. COMPOSITION — classes containing objects & arrays
 ************************************************************/

class Engine {
  constructor(hp) {
    this.hp = hp;
  }

  info() {
    return `Engine: ${this.hp} HP`;
  }
}

class Car {
  constructor(make, model, engine) {
    this.make = make;
    this.model = model;
    this.engine = engine; // composition: Car HAS-A Engine
    this.wheels = [];     // array inside class
  }

  addWheel(wheel) {
    this.wheels.push(wheel);
  }

  description() {
    return `${this.make} ${this.model} with ${this.engine.info()}`;
  }
}

const engine = new Engine(250);
const car = new Car("Toyota", "Supra", engine);
car.addWheel({ position: "front-left" });
car.addWheel({ position: "front-right" });
console.log(car.description());
console.log("Wheels count:", car.wheels.length);



/************************************************************
 * 10. CONDITIONALS INSIDE METHODS (practical patterns)
 ************************************************************/

class AccessControl {
  constructor(user) {
    this.user = user; // user = { role: "admin" } typically
  }

  canEdit() {
    // condition with logical operators
    return this.user && (this.user.role === "admin" || this.user.permissions?.includes("edit"));
  }

  requireAdmin() {
    if (!this.canEdit()) {
      throw new Error("Admin privileges required");
    }
    return true;
  }
}

const userA = { name: "Femi", role: "editor", permissions: ["edit"] };
const ac = new AccessControl(userA);
console.log("canEdit:", ac.canEdit()); // true



/************************************************************
 * 11. LOOPS INSIDE METHODS — iterating class data
 ************************************************************/

class ScoreBoard {
  constructor() {
    this.scores = [];
  }

  addScore(name, score) {
    this.scores.push({ name, score });
  }

  topScorers(threshold = 50) {
    const result = [];
    // for..of loop + conditional
    for (const entry of this.scores) {
      if (entry.score >= threshold) result.push(entry);
    }
    return result;
  }

  average() {
    if (this.scores.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < this.scores.length; i++) { // classic for with operator
      sum += this.scores[i].score;
    }
    return sum / this.scores.length;
  }
}

const sb = new ScoreBoard();
sb.addScore("Ada", 95);
sb.addScore("Bola", 42);
sb.addScore("Chin", 76);
console.log("Top scorers:", sb.topScorers(70));
console.log("Average:", sb.average());



/************************************************************
 * 12. CLASSES INSIDE FUNCTIONS & FACTORY PATTERN (practical)
 ************************************************************/

function createLogger(level = "info") {
  // factory returns class instance configured
  class Logger {
    constructor(prefix = "") {
      this.prefix = prefix;
      this.level = level; // closure-captured default
    }

    log(msg) {
      console.log(`[${this.level.toUpperCase()}] ${this.prefix} ${msg}`);
    }

    setLevel(l) {
      this.level = l;
    }
  }

  return new Logger();
}

const logger = createLogger("debug");
logger.log("This is a debug message"); // [DEBUG]  This is a debug message



/************************************************************
 * 13. ERROR HANDLING INSIDE METHODS (practical)
 ************************************************************/

class SafeCalculator {
  divide(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
      throw new TypeError("Arguments must be numbers");
    }
    if (b === 0) {
      throw new Error("Division by zero");
    }
    return a / b;
  }
}

const calc = new SafeCalculator();
try {
  console.log("10 / 2 =", calc.divide(10, 2));
  // console.log(calc.divide(5, 0)); // would throw
} catch (err) {
  console.error("Calc error:", err.message);
}



/************************************************************
 * 14. REAL-WORLD EXAMPLE — BANK ACCOUNT (practical)
 ************************************************************/

class BankAccount {
  #balance = 0; // private

  constructor(owner, initial = 0) {
    this.owner = owner;
    this.#balance = initial;
    this.transactions = []; // record of transactions
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit must be positive");
    this.#balance += amount;
    this.transactions.push({ type: "deposit", amount, date: new Date() });
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error("Withdraw must be positive");
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    this.transactions.push({ type: "withdraw", amount, date: new Date() });
    return this.#balance;
  }

  transferTo(amount, otherAccount) {
    // operator chaining + method calls
    this.withdraw(amount);
    otherAccount.deposit(amount);
    return true;
  }

  getBalance() {
    return this.#balance;
  }

  summary() {
    // loop through transactions and build summary string (for loop)
    let lines = [];
    for (const t of this.transactions) {
      lines.push(`${t.type} ${t.amount} on ${t.date.toISOString()}`);
    }
    return `Owner: ${this.owner}\nBalance: ${this.#balance}\nTransactions:\n${lines.join("\n")}`;
  }
}

// demo
const acc1 = new BankAccount("Ngozi", 1000);
const acc2 = new BankAccount("Tunde", 200);
acc1.deposit(500);
acc1.withdraw(200);
acc1.transferTo(300, acc2);
console.log("Acc1 balance:", acc1.getBalance());
console.log("Acc2 balance:", acc2.getBalance());
console.log(acc1.summary());



/************************************************************
 * 15. REAL-WORLD EXAMPLE — SHOPPING CART (practical)
 ************************************************************/

class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class ShoppingCart {
  constructor() {
    this.items = []; // array of {product, qty}
  }

  addProduct(product, qty = 1) {
    // find existing
    const entry = this.items.find(e => e.product.id === product.id);
    if (entry) {
      entry.qty += qty; // operator +=
    } else {
      this.items.push({ product, qty });
    }
  }

  removeProduct(productId) {
    // filter to remove — non-mutating pattern
    this.items = this.items.filter(e => e.product.id !== productId);
  }

  total() {
    // reduce with operator *
    return this.items.reduce((sum, e) => sum + e.product.price * e.qty, 0);
  }

  summary() {
    return this.items.map(e => `${e.product.name} x${e.qty} = ${e.product.price * e.qty}`).join("\n");
  }
}

// demo
const p1 = new Product(1, "Laptop", 250000);
const p2 = new Product(2, "Mouse", 5000);
const cart2 = new ShoppingCart();
cart2.addProduct(p1, 1);
cart2.addProduct(p2, 2);
cart2.addProduct(p2, 1); // increases qty
console.log("Cart total:", cart2.total());
console.log(cart2.summary());



/************************************************************
 * 16. MIXINS (practical pattern) — small reusable behavior
 ************************************************************/

const TimestampMixin = Base => class extends Base {
  stamp() {
    this.timestamp = new Date();
  }
};

class Note {
  constructor(text) {
    this.text = text;
  }
}

class TimedNote extends TimestampMixin(Note) {}

const n = new TimedNote("Remember to commit");
n.stamp();
console.log(n.text, n.timestamp.toISOString());



/************************************************************
 * 17. SERIALIZATION & toJSON (practical)
 ************************************************************/

class User {
  constructor(id, name, secret) {
    this.id = id;
    this.name = name;
    this._secret = secret; // underscore denotes "internal" (not enforced)
  }

  toJSON() {
    // control what JSON.stringify returns
    return { id: this.id, name: this.name };
  }
}

const u = new User(1, "Eze", "topsecret");
console.log("JSON:", JSON.stringify(u)); // secret omitted



/************************************************************
 * 18. PERFORMANCE TIPS (practical notes in comments)
 *
 *  - Put methods on prototype (class syntax does this).
 *  - Use composition for flexible code rather than deep inheritance.
 *  - Avoid heavy computation in constructors.
 *  - Reuse objects/arrays where possible to reduce allocations.
 ************************************************************/



/************************************************************
 * 19. QUICK REFERENCE EXAMPLES (compact)
 ************************************************************/

// create class instance
class Simple {
  constructor(x = 0) { this.x = x; }
  inc() { this.x++; return this.x; }
  static make(n) { return new Simple(n); }
}

const s = Simple.make(3);
console.log("Simple inc:", s.inc());

/************************************************************
 * END OF JAVASCRIPT CLASSES MASTERFILE
 ************************************************************/
