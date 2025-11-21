/********************************************************************
 *  JAVASCRIPT CONDITIONALS — DEEP EXPLANATIONS + MANY EXAMPLES
 *  Covers:
 *   - if
 *   - else
 *   - else if
 *   - nested conditionals
 *   - switch/case
 *   - ternary operator
 *   - short-circuit conditionals (&&, ||)
 *   - optional chaining (?.)
 *   - nullish coalescing (??)
 *
 *  Each section includes:
 *   - What it is
 *   - Symbol explanation
 *   - Multiple examples
 *   - Use in functions, classes, variables, methods
 ********************************************************************/



/************************************************************
 * 1. BASIC IF STATEMENT
 * ----------------------------------------------------------
 *  The "if" statement checks if a condition is TRUE.
 *  Syntax:
 *      if (condition) { ... }
 *
 *  The condition must evaluate to: true or false
 ************************************************************/

let age = 20;

if (age >= 18) {       // condition is TRUE
  console.log("You are an adult.");
}



/************************************************************
 * 2. IF + ELSE
 * ----------------------------------------------------------
 *  "else" is used when the "if" condition is FALSE.
 ************************************************************/

let temperature = 30;

if (temperature > 35) {
  console.log("It is very hot!");
} else {
  console.log("Normal temperature.");
}



/************************************************************
 * 3. IF + ELSE IF + ELSE
 * ----------------------------------------------------------
 *  "else if" checks additional conditions if previous ones fail.
 ************************************************************/

let score = 75;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 70) {
  console.log("Grade: B");
} else {
  console.log("Grade: C or lower");
}



/************************************************************
 * 4. NESTED IF STATEMENTS
 * ----------------------------------------------------------
 *  Conditionals inside other conditionals.
 ************************************************************/

let isLoggedIn = true;
let isAdmin = false;

if (isLoggedIn) {
  console.log("Logged in.");

  if (isAdmin) {
    console.log("You are an admin.");
  } else {
    console.log("You are a normal user.");
  }
}



/************************************************************
 * 5. CONDITIONALS INSIDE FUNCTIONS
 ************************************************************/

function checkPermission(role) {
  if (role === "admin") {
    return "Access granted.";
  } else if (role === "moderator") {
    return "Limited access granted.";
  } else {
    return "Access denied.";
  }
}

console.log(checkPermission("moderator"));



/************************************************************
 * 6. CONDITIONALS INSIDE CLASS & METHOD
 ************************************************************/

class User {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  canVote() {
    if (this.age >= 18) {
      return `${this.name} is eligible to vote.`;
    }
    return `${this.name} is NOT eligible to vote.`;
  }
}

let u1 = new User("Chinedu", 21);
console.log(u1.canVote());

let u2 = new User("Amara", 16);
console.log(u2.canVote());



/************************************************************
 * 7. SWITCH STATEMENT
 * ----------------------------------------------------------
 *  Used when checking the SAME value against many options.
 *  Syntax:
 *      switch(expression) {
 *          case value1: ...
 *          case value2: ...
 *          default: ...
 *      }
 ************************************************************/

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
  default:
    console.log("Unknown day");
}



/************************************************************
 * 8. SWITCH IN FUNCTIONS
 ************************************************************/

function getDayName(num) {
  switch (num) {
    case 1: return "Monday";
    case 2: return "Tuesday";
    case 3: return "Wednesday";
    default: return "Invalid day";
  }
}

console.log(getDayName(2));



/************************************************************
 * 9. TERNARY OPERATOR (?:)
 * ----------------------------------------------------------
 *  Shorthand for simple conditionals.
 *
 *  Syntax:
 *      condition ? expression_if_true : expression_if_false
 ************************************************************/

let balance = 500;

let accountStatus = balance >= 1000
  ? "Premium Customer"
  : "Regular Customer";

console.log(accountStatus);



/************************************************************
 * 10. TERNARY IN FUNCTIONS
 ************************************************************/

function canDrink(age) {
  return age >= 18 ? "Yes, allowed." : "Not allowed.";
}

console.log(canDrink(15));



/************************************************************
 * 11. USING TERNARY INSIDE CLASSES
 ************************************************************/

class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }

  status() {
    return this.salary >= 200000
      ? `${this.name} is a high earner.`
      : `${this.name} is a normal earner.`;
  }
}

let emp = new Employee("Ngozi", 250000);
console.log(emp.status());



/************************************************************
 * 12. SHORT-CIRCUIT CONDITIONALS
 * ----------------------------------------------------------
 *  These use logical operators:
 *    && (AND)
 *    || (OR)
 *
 *  They work as CONDITION CHECKERS.
 ************************************************************/

// AND (&&) — runs right side ONLY if left is true
true && console.log("This will run.");
false && console.log("This will NOT run.");

// OR (||) — runs right side ONLY if left is false
false || console.log("Left is false, so this runs.");



/************************************************************
 * 13. SHORT-CIRCUIT INSIDE FUNCTIONS
 ************************************************************/

function printIfAdult(age) {
  age >= 18 && console.log("Adult confirmed!");
}

printIfAdult(19);



/************************************************************
 * 14. OPTIONAL CHAINING (?.)
 * ----------------------------------------------------------
 *  Prevents errors when accessing deep properties.
 ************************************************************/

let product = {
  details: {
    name: "Laptop"
  }
};

console.log(product.details?.name);   // Works
console.log(product.price?.amount);   // undefined (but no error)



/************************************************************
 * 15. OPTIONAL CHAINING IN FUNCTIONS
 ************************************************************/

function getCountry(user) {
  return user?.address?.country ?? "Country not set";
}

console.log(getCountry({ address: { country: "Nigeria" } }));
console.log(getCountry({}));



/************************************************************
 * 16. NULLISH COALESCING (??)
 * ----------------------------------------------------------
 *  Returns right side ONLY when left is NULL or UNDEFINED.
 *
 *  Best for default values.
 ************************************************************/

let input = null;

// if input is null → use default
let output = input ?? "Default Value";

console.log(output);



/************************************************************
 * 17. NULLISH IN CLASS CONSTRUCTORS
 ************************************************************/

class Config {
  constructor(mode) {
    this.mode = mode ?? "light";  // use default if null/undefined
  }
}

let c1 = new Config("dark");
let c2 = new Config(undefined);

console.log(c1.mode); // dark
console.log(c2.mode); // light



/****************************************************************
 * END OF FILE
 ****************************************************************/
