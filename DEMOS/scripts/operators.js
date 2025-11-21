/*****************************************************************************
 * operators-master.js
 * Medium Extended: In-depth, commented, multi-context examples of JS operators
 *
 * Save as operators-master.js and run with Node: `node operators-master.js`
 *
 * Structure:
 *  - SYMBOL TABLE (quick reference)
 *  - Concept notes (coercion, precedence, short-circuiting)
 *  - Sections:
 *      Arithmetic, Assignment, Comparison, Logical, Bitwise,
 *      String, Spread/Rest, Ternary, Nullish coalescing, Optional chaining,
 *      typeof, instanceof, in, delete, comma, new, void, this, others
 *  - Each section: symbol definition, one-line examples, multi-line examples,
 *    and usage inside variable, function, class, and method where appropriate.
 *****************************************************************************/

/*****************************************************************************
 * SYMBOL TABLE — operator => what it is & main use (quick reference)
 *****************************************************************************
 * Arithmetic:
 *   +  -  *  /  %  **    -> math operations (plus also concatenates strings)
 *   ++  --               -> increment / decrement (pre and post forms)
 *
 * Assignment:
 *   =   +=  -=  *=  /=  %=  **=  -> assign / update variable values
 *
 * Comparison:
 *   ==  !=         -> loose equality / inequality (performs type coercion)
 *   === !==        -> strict equality / inequality (no coercion)
 *   > < >= <=      -> numeric or lexicographic comparisons
 *
 * Logical:
 *   &&  ||  !       -> boolean logic; && and || short-circuit
 *
 * Bitwise:
 *   &  |  ^  ~  <<  >>  >>> -> operate on 32-bit integer representations
 *
 * String:
 *   + (concatenation), template literals `${}` (preferred for readability)
 *
 * Spread / Rest:
 *   ...             -> Spread: expand iterable; Rest: collect args into array
 *
 * Ternary:
 *   condition ? a : b   -> compact if-else
 *
 * Nullish coalescing:
 *   ??                -> returns right operand if left is null or undefined
 *
 * Optional chaining:
 *   obj?.prop or obj?.[expr] -> short-circuit when property is missing
 *
 * Type & meta:
 *   typeof  -> returns type string
 *   instanceof -> prototype chain check
 *   in -> checks property presence in object (own or prototype)
 *   delete -> removes object property
 *   new -> instantiate an object via constructor
 *   void -> evaluate expression and return undefined
 *   , (comma) -> evaluate several expressions and return last one
 *   this -> context reference inside function/method
 *
 *****************************************************************************/

/*****************************************************************************
 * CONCEPT NOTES (important concepts used repeatedly in examples)
 *
 * 1) Type coercion:
 *    - JS will try to convert values between types during some operations.
 *    - '+' with a string coerces numeric values to strings (concatenation).
 *    - '==' performs type coercion; '===' does not.
 *
 * 2) Operator precedence:
 *    - Some operators bind more tightly; parentheses () change evaluation order.
 *    - Example precedence (high to low): () -> unary (++, --, typeof) -> * / % ->
 *      + - -> << >> -> < <= -> == === -> && -> || -> ?:
 *
 * 3) Short-circuiting:
 *    - For `a && b`: if a is falsy, result is a (b not evaluated).
 *    - For `a || b`: if a is truthy, result is a (b not evaluated).
 *
 * 4) Mutability vs immutability:
 *    - Assignment operators mutate variables.
 *    - Spread operator is often used to produce new (non-mutated) arrays/objects.
 *
 *****************************************************************************/

/*****************************************************************************
 * SECTION 1 — ARITHMETIC OPERATORS
 *****************************************************************************/

console.log("\n--- ARITHMETIC OPERATORS ---");

// Addition (+) — numeric add or string concatenation
let add1 = 5 + 3;                    // number addition -> 8
let add2 = "5" + 3;                  // string concatenation -> "53" (3 coerced to "3")
console.log("5 + 3 =", add1, "| '5' + 3 =", add2);

// Subtraction (-), Multiplication (*), Division (/)
console.log("10 - 4 =", 10 - 4);     // 6
console.log("6 * 7 =", 6 * 7);       // 42
console.log("20 / 5 =", 20 / 5);     // 4

// Modulus (%) -> remainder of integer division
console.log("10 % 3 =", 10 % 3);     // 1

// Exponentiation (**)
console.log("2 ** 8 =", 2 ** 8);     // 256

// Increment / Decrement (prefix and postfix)
let inc = 10;
console.log("postfix inc:", inc++);  // logs 10, then inc becomes 11
console.log("after postfix inc:", inc);
console.log("prefix inc:", ++inc);   // increments to 12 then logs 12

// Multi-line arithmetic example in a function (practical)
function computeInvoice(subtotal, taxPercent, discountAmount) {
  // Using arithmetic and assignment operators to compute a final total
  // Explain each step in comments
  // subtotal: base price
  // taxPercent: e.g., 5 for 5%
  // discountAmount: absolute discount
  let tax = (subtotal * taxPercent) / 100; // multiplication then division
  let totalBeforeDiscount = subtotal + tax; // addition
  let finalTotal = totalBeforeDiscount - discountAmount; // subtraction
  // Round to 2 decimals:
  finalTotal = Math.round(finalTotal * 100) / 100;
  return finalTotal;
}

console.log("Invoice example:", computeInvoice(100, 7.5, 5)); // 102.5

// Use inside a class (demonstrating arithmetic use in methods)
class Calculator {
  constructor(initial = 0) {
    this.value = initial; // assignment operator
  }

  add(n) { this.value += n; return this.value; } // += mutates this.value
  multiply(n) { this.value *= n; return this.value; } // *=
  reset() { this.value = 0; return this.value; }
}

const calc = new Calculator(10);
console.log("Calculator add(5):", calc.add(5));      // 15
console.log("Calculator multiply(2):", calc.multiply(2)); // 30
console.log("Calculator reset():", calc.reset());    // 0

/*****************************************************************************
 * SECTION 2 — ASSIGNMENT OPERATORS
 *****************************************************************************/

console.log("\n--- ASSIGNMENT OPERATORS ---");

// Basic assignment '='
let aVar = 7;       // assign 7 to aVar

// Compound assignments
aVar += 3;          // same as aVar = aVar + 3 -> now 10
aVar *= 2;          // aVar = aVar * 2 -> now 20
aVar -= 5;          // aVar = aVar - 5 -> 15
aVar /= 3;          // aVar = aVar / 3 -> 5
console.log("Compound assignments result:", aVar);

// Assignment inside expressions (comma operator used later for demo)
// Warning: assignment returns the assigned value
let bVar;
let assigned = (bVar = 42); // assigned === 42 and bVar === 42
console.log("assignment returns value (assigned):", assigned);

// Use inside function
function accumulate(start, ...nums) {
  // start is mutated by assignment operators
  for (const n of nums) {
    start += n; // accumulate sum with +=
  }
  return start;
}
console.log("accumulate(1,2,3,4) =>", accumulate(1,2,3,4)); // 10

// Assignment inside a class constructor + method
class Counter {
  constructor(init = 0) {
    this.count = init; // normal assignment
  }
  incrementBy(n = 1) {
    // Use pre-increment to show difference: ++this.count returns new value
    this.count += n;
    return this.count;
  }
}
const ctr = new Counter(5);
console.log("Counter incrementBy(3):", ctr.incrementBy(3)); // 8

/*****************************************************************************
 * SECTION 3 — COMPARISON OPERATORS
 *****************************************************************************/

console.log("\n--- COMPARISON OPERATORS ---");

// Loose equality ==  (performs type coercion)
console.log("'5' == 5:", '5' == 5);     // true — '5' coerced to number 5

// Strict equality === (no coercion)
console.log("'5' === 5:", '5' === 5);   // false — types differ

// Inequality
console.log("5 != '5':", 5 != '5');     // false (coerced equal)
console.log("5 !== '5':", 5 !== '5');   // true

// Greater than / less than (works for numbers, strings lexicographically)
console.log("10 > 7:", 10 > 7);
console.log("'b' > 'a' (lexicographic):", 'b' > 'a'); // true

// Edge cases with NaN
console.log("NaN === NaN:", NaN === NaN); // false — NaN is not equal to itself
console.log("Number.isNaN(NaN):", Number.isNaN(NaN)); // true — proper check

// Multi-check pattern in a function
function isAdult(age) {
  // Use comparison operator >= to decide
  return age >= 18;
}
console.log("isAdult(18):", isAdult(18));

// Using comparisons in an array filter
const mixed = [1, '2', 3, 'four', 5];
const onlyNumbers = mixed.filter(item => typeof item === 'number' && item > 2);
console.log("onlyNumbers > 2:", onlyNumbers); // [3,5]

// Use inside class static method
class Validator {
  static isPositive(n) { return n > 0; }
}
console.log("Validator.isPositive(3):", Validator.isPositive(3));

/*****************************************************************************
 * SECTION 4 — LOGICAL OPERATORS (&&, ||, !)
 *****************************************************************************/

console.log("\n--- LOGICAL OPERATORS ---");

// Basic logical truth table behavior
console.log("true && true:", true && true);   // true
console.log("true && false:", true && false); // false
console.log("true || false:", true || false); // true
console.log("!true:", !true);                 // false

// Short-circuiting — practical examples:
function expensive() { console.log("expensive() called"); return 42; }

console.log("false && expensive():", false && expensive()); // expensive() NOT called
console.log("true || expensive():", true || expensive());   // expensive() NOT called

// Using logical operators for default values (older pattern before ??)
let maybe = null;
let defaultVal = maybe || "fallback"; // returns "fallback" because maybe is falsy
console.log("maybe || fallback:", defaultVal);

// But beware: || treats empty string, 0, false as falsy — may be undesired.
// Nullish coalescing (??) covers that (see section later).

// Using inside a method to guard behavior
class Auth {
  constructor(user) { this.user = user; }
  canEdit() {
    // Must be logged-in user and have role 'editor'
    return this.user && this.user.role === 'editor';
  }
}
const auth = new Auth({ name: "Ada", role: "editor" });
console.log("auth.canEdit():", auth.canEdit());

/*****************************************************************************
 * SECTION 5 — BITWISE OPERATORS
 *****************************************************************************/

console.log("\n--- BITWISE OPERATORS ---");

/*
 * Bitwise operators work on 32-bit signed integers.
 * They are useful in low-level operations, flags, masks.
 * Example: & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), >> (signed right shift), >>> (unsigned right shift)
 */

console.log("5 & 1:", 5 & 1); // 0101 & 0001 = 0001 -> 1
console.log("5 | 1:", 5 | 1); // 0101 | 0001 = 0101 -> 5
console.log("5 ^ 1:", 5 ^ 1); // 0101 ^ 0001 = 0100 -> 4
console.log("~5:", ~5);       // bitwise NOT, result is -(5+1) -> -6 (two's complement)
console.log("1 << 3:", 1 << 3); // left shift -> 8
console.log("8 >> 2:", 8 >> 2); // right shift -> 2

// Use-case: flag checking
const Flags = {
  READ: 1 << 0,  // 1
  WRITE: 1 << 1, // 2
  EXEC: 1 << 2,  // 4
};

let myFlags = Flags.READ | Flags.WRITE; // combine with |
console.log("Has WRITE flag:", Boolean(myFlags & Flags.WRITE)); // true
console.log("Has EXEC flag:", Boolean(myFlags & Flags.EXEC));   // false

/*****************************************************************************
 * SECTION 6 — STRING OPERATORS
 *****************************************************************************/

console.log("\n--- STRING OPERATORS ---");

// Concatenation with + (beware of coercion)
console.log("'Hello' + ' ' + 'World' =", "Hello" + " " + "World");

let username = "Eze";
// Template literal — preferred: readable and supports expressions
let welcome = `Hello, ${username.toUpperCase()}!`; // expression inside ${}
console.log("Template literal:", welcome);

// Using strings in a method & function
function greet(userName) {
  return `Hi ${userName}, you have ${userName.length} chars in your name.`;
}
console.log(greet("Chinedu"));

class Greeter {
  constructor(prefix = "Hey") { this.prefix = prefix; }
  greet(name) { return `${this.prefix} ${name}`; }
}
console.log(new Greeter("Hola").greet("Ada"));

/*****************************************************************************
 * SECTION 7 — SPREAD (...) AND REST (...) OPERATORS
 *****************************************************************************/

console.log("\n--- SPREAD & REST ---");

// Spread: array expansion
const arr = [1,2,3];
const arr2 = [0, ...arr, 4]; // expands arr into arr2
console.log("arr2:", arr2);

// Spread with objects (shallow copy)
const objA = {a: 1, b: 2};
const objB = {...objA, c: 3}; // copied properties
console.log("objB:", objB);

// Rest parameters in function (collects remaining args into array)
function sumAll(first, ...rest) {
  // rest is an array of remaining args
  return rest.reduce((s, n) => s + n, first);
}
console.log("sumAll(1,2,3,4) =>", sumAll(1,2,3,4)); // 10

// Use spread to clone arrays safely (avoid mutating original)
const original = [1,2,3];
const clone = [...original];
clone.push(4);
console.log("original:", original, "clone:", clone);

/*****************************************************************************
 * SECTION 8 — TERNARY OPERATOR ( ? : )
 *****************************************************************************/

console.log("\n--- TERNARY OPERATOR ---");

let score = 75;
let grade = score >= 90 ? 'A' :
            score >= 80 ? 'B' :
            score >= 70 ? 'C' : 'F'; // nested ternaries (read carefully)
console.log("grade:", grade);

// Using ternary inside a function
function statusMessage(isOnline) {
  return isOnline ? "Online" : "Offline";
}
console.log("statusMessage(true):", statusMessage(true));

/*****************************************************************************
 * SECTION 9 — NULLISH COALESCING ( ?? ) VS OR (||)
 *****************************************************************************/

console.log("\n--- NULLISH COALESCING (??) ---");

let val1 = null;
let f1 = val1 ?? "default"; // returns "default" only if val1 is null or undefined
console.log("null ?? default:", f1);

let val2 = 0;
let f2_or = val2 || 5;  // returns 5 because 0 is falsy
let f2_nullish = val2 ?? 5; // returns 0 because val2 is not null/undefined
console.log("0 || 5 =>", f2_or, "| 0 ?? 5 =>", f2_nullish);

/*****************************************************************************
 * SECTION 10 — OPTIONAL CHAINING (?.)
 *****************************************************************************/

console.log("\n--- OPTIONAL CHAINING (?.) ---");

const person = { name: "Zoe", contact: { phone: "1234" } };
console.log("person.contact?.phone:", person.contact?.phone); // "1234"
console.log("person.address?.street:", person.address?.street); // undefined, no error

// Optional call (?.()): call function only if it exists
const maybeFn = null;
console.log("maybeFn?.()", maybeFn?.()); // undefined, safe

/*****************************************************************************
 * SECTION 11 — typeof, instanceof, in, delete
 *****************************************************************************/

console.log("\n--- typeof, instanceof, in, delete ---");

// typeof
console.log("typeof 42:", typeof 42);           // "number"
console.log("typeof 'hi':", typeof 'hi');       // "string"
console.log("typeof null (quirk):", typeof null); // "object" (historical JS quirk)

// instanceof (checks prototype chain)
class Animal {}
const doggo = new Animal();
console.log("doggo instanceof Animal:", doggo instanceof Animal);

// in operator (checks property presence in object or prototype chain)
const o = {x: 1};
console.log("'x' in o:", 'x' in o);
console.log("'toString' in o (prototype):", 'toString' in o);

// delete operator (removes a property)
const person2 = { name: "Ayo", age: 30 };
delete person2.age;
console.log("person2 after delete:", person2);

/*****************************************************************************
 * SECTION 12 — COMMA OPERATOR ',' and void
 *****************************************************************************/

console.log("\n--- COMMA OPERATOR and void ---");

// Comma operator: evaluates each operand and returns the last
let last = (1, 2, 3, "final"); // "final"
console.log("comma operator returns last:", last);

// void: evaluate expression and return undefined
console.log("void 0 === undefined:", void 0 === undefined); // true

/*****************************************************************************
 * SECTION 13 — new, this, function contexts
 *****************************************************************************/

console.log("\n--- new, this, functions and contexts ---");

// new operator: create object via constructor function or class
function Person(name) {
  this.name = name; // 'this' points to new instance
}
const p1 = new Person("Sam");
console.log("p1.name:", p1.name);

// this inside methods vs arrow functions
const ctx = {
  value: 10,
  method() {
    console.log("method this.value:", this.value); // `this` bound to ctx
  },
  arrow: () => {
    // arrow functions don't bind their own `this`; they inherit from surrounding scope
    console.log("arrow this (likely global or undefined in strict):", this && this.value);
  }
};
ctx.method();
ctx.arrow();

/*****************************************************************************
 * SECTION 14 — EXPLAINED EXAMPLES — putting many operators together
 *****************************************************************************/

console.log("\n--- COMBINED EXAMPLES (variables, functions, class) ---");

// Example: A small library managing a shopping cart demonstrating many operators
class ShoppingCart {
  constructor(owner) {
    this.owner = owner; // assignment
    this.items = [];    // array to hold items
    this.flags = 0;     // bitwise flags maybe for discounts, etc.
  }

  addItem(item) {
    // Spread to create new array (non-mutating pattern)
    this.items = [...this.items, item];
    return this.items;
  }

  totalPrice() {
    // reduce with arithmetic
    return this.items.reduce((sum, it) => sum + (it.price ?? 0), 0);
  }

  hasDiscountFlag(flag) {
    // bitwise & to check flags
    return Boolean(this.flags & flag);
  }

  applyDiscountFlag(flag) {
    // set flag using bitwise OR
    this.flags |= flag;
  }

  clearDiscountFlag(flag) {
    // clear flag using bitwise AND with NOT
    this.flags &= ~flag;
  }

  summary() {
    // optional chaining and nullish coalescing for safety
    const ownerName = this.owner?.name ?? "Unknown buyer";
    const total = this.totalPrice();
    return `${ownerName} - items: ${this.items.length} - total: ${total}`;
  }
}

// Use the class with several operators
const cart = new ShoppingCart({ name: "Nia" });
cart.addItem({ name: "Book", price: 12.99 });
cart.addItem({ name: "Pen", price: 1.5 });
console.log("cart.summary():", cart.summary()); // uses template, nullish

// Demonstrate flags
const DISCOUNT = { MEMBER: 1 << 0, SEASONAL: 1 << 1 };
cart.applyDiscountFlag(DISCOUNT.MEMBER);
console.log("has member discount:", cart.hasDiscountFlag(DISCOUNT.MEMBER)); // true
cart.clearDiscountFlag(DISCOUNT.MEMBER);
console.log("after clearing:", cart.hasDiscountFlag(DISCOUNT.MEMBER)); // false

/*****************************************************************************
 * SECTION 15 — ADDITIONAL NOTES, TRICKS & GOTCHAS
 *****************************************************************************/

/*
 * 1) Precedence matters:
 *      a + b * c equals a + (b * c) because * has higher precedence.
 *      Use parentheses to make your intent explicit.
 *
 * 2) '+' operator with objects:
 *      - If you attempt {} + {} at top-level it may be parsed as a block then plus.
 *      - To convert object to primitives, JS calls valueOf() and toString().
 *
 * 3) Avoid depending on implicit coercion:
 *      - Prefer === and !== to avoid unexpected behavior.
 *
 * 4) Mutating arrays vs creating new arrays:
 *      - push/pop mutate; spread and concat produce new arrays.
 *
 * 5) Optional chaining and nullish coalescing are modern and safer for defaults.
 *
 * 6) Bitwise operations convert values to 32-bit signed ints — be mindful of overflow.
 *
 * 7) Use typeof for quick type checks but be aware of typeof null === 'object'.
 */

/*****************************************************************************
 * QUICK REFERENCE OUTPUT (show results of the primary operators in a compact form)
 *****************************************************************************/

console.log("\n--- QUICK REFERENCE OUTPUT ---");
console.log("Arithmetic: 3+2=", 3+2, "| 5%2=", 5%2, "| 2**3=", 2**3);
console.log("Assignment: let z=2; z*=3 ->", (()=>{ let z=2; z*=3; return z; })());
console.log("Comparison: '2'==2 ->", '2'==2, "| '2'===2 ->", '2'===2);
console.log("Logical short-circuit: null || 'x' ->", null || 'x', "| 'y' && 'z' ->", 'y' && 'z');
console.log("Spread: [...[1,2],3] ->", [...[1,2],3]);
console.log("Nullish: null ?? 'x' ->", null ?? 'x');
console.log("Optional chain: ({}).a?.b ->", ({}).a?.b);

/*****************************************************************************
 * END OF FILE - operators-master.js
 *
 * If you want:
 *  - a version with even more examples per operator (Full or Maximum),
 *  - conversion into a downloadable .js file,
 *  - the same content broken into smaller modules,
 *  - or a short interactive HTML page that shows outputs,
 * tell me and I'll produce it.
 *****************************************************************************/
