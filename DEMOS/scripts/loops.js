/***********************************************************************
 *  JAVASCRIPT LOOPS — FULL TUTORIAL
 *
 *  Includes:
 *   - What loops are
 *   - for loop
 *   - while loop
 *   - do…while loop
 *   - for…in loop
 *   - for…of loop
 *   - Looping arrays
 *   - Looping objects
 *   - Operators + conditionals inside loops
 *   - Functions + classes using loops
 ***********************************************************************/



/***********************************************************************
 * 1. WHAT ARE LOOPS?
 * ---------------------------------------------------------------------
 * Loops allow you to repeat code multiple times.
 * They automate repetition so you don’t have to write the same line.
 ***********************************************************************/



/***********************************************************************
 * 2. “FOR” LOOP  
 * ---------------------------------------------------------------------
 * Syntax:
 *    for (start; condition; increment) { ... }
 *
 * Meaning:
 *   - start       → where the loop begins
 *   - condition   → loop runs while TRUE
 *   - increment   → changes the counter each cycle
 ***********************************************************************/

for (let i = 1; i <= 5; i++) {
  console.log("For loop count:", i);
}



/***********************************************************************
 * 3. FOR LOOP WITH OPERATORS & CONDITIONALS
 ***********************************************************************/

for (let i = 1; i <= 10; i++) {
  // modulus operator
  if (i % 2 === 0) {
    console.log(i, "is even");
  } else {
    console.log(i, "is odd");
  }
}



/***********************************************************************
 * 4. LOOPING OVER ARRAYS (Classic for-loop)
 ***********************************************************************/

let numbers = [10, 20, 30, 40];

for (let i = 0; i < numbers.length; i++) {
  console.log("Array element:", numbers[i]);
}



/***********************************************************************
 * 5. WHILE LOOP
 * ---------------------------------------------------------------------
 * Syntax:
 *    while (condition) { ... }
 *
 * Loop continues WHILE the condition is true.
 ***********************************************************************/

let count = 1;

while (count <= 5) {
  console.log("While loop:", count);
  count++; // important — prevents infinite loop
}



/***********************************************************************
 * 6. WHILE LOOP WITH ARRAYS
 ***********************************************************************/

let index = 0;

while (index < numbers.length) {
  console.log("While array:", numbers[index]);
  index++;
}



/***********************************************************************
 * 7. DO…WHILE LOOP  
 * ---------------------------------------------------------------------
 * Always runs at least once before checking the condition.
 ***********************************************************************/

let n = 1;

do {
  console.log("Do-while iteration:", n);
  n++;
} while (n <= 3);



/***********************************************************************
 * 8. FOR…OF LOOP  
 * ---------------------------------------------------------------------
 * Used to loop through VALUES of:
 *   - arrays
 *   - strings
 *   - maps
 *   - sets
 *
 * Syntax:
 *    for (let item of array) { ... }
 ***********************************************************************/

let fruits = ["Mango", "Orange", "Apple"];

for (let fruit of fruits) {
  console.log("Fruit:", fruit);
}



/***********************************************************************
 * 9. FOR…IN LOOP  
 * ---------------------------------------------------------------------
 * Used to loop through KEYS of:
 *   - objects
 *   - arrays (but not recommended)
 *
 * Syntax:
 *    for (let key in object) { ... }
 ***********************************************************************/

let user = {
  name: "David",
  age: 22,
  country: "Nigeria"
};

for (let key in user) {
  console.log(key, "=>", user[key]);
}



/***********************************************************************
 * 10. LOOPING OBJECTS WITH FOR…IN + CONDITION
 ***********************************************************************/

for (let key in user) {
  if (typeof user[key] === "string") {
    console.log("String property:", key, user[key]);
  }
}



/***********************************************************************
 * 11. LOOPING WITH BREAK & CONTINUE  
 * ---------------------------------------------------------------------
 * break     → stops entire loop
 * continue  → skips current iteration
 ***********************************************************************/

for (let i = 1; i <= 10; i++) {
  if (i === 5) break;       // stop loop entirely
  console.log("Break test:", i);
}

for (let i = 1; i <= 5; i++) {
  if (i === 3) continue;    // skip 3
  console.log("Continue test:", i);
}



/***********************************************************************
 * 12. USING LOOPS IN FUNCTIONS
 ***********************************************************************/

function getEvenNumbers(arr) {
  let result = [];
  for (let num of arr) {
    if (num % 2 === 0) result.push(num);
  }
  return result;
}

console.log(getEvenNumbers([5, 10, 12, 17, 20]));



/***********************************************************************
 * 13. USING LOOPS IN CLASSES & METHODS
 ***********************************************************************/

class Cart {
  constructor() {
    this.items = [];
  }

  add(item) {
    this.items.push(item);
  }

  totalPrice() {
    let total = 0;

    // loop through array stored in object
    for (let item of this.items) {
      total += item.price;
    }

    return total;
  }
}

let cart = new Cart();

cart.add({ name: "Laptop", price: 200000 });
cart.add({ name: "Mouse", price: 5000 });

console.log("Total cart price:", cart.totalPrice());



/***********************************************************************
 * 14. NESTED LOOPS (loop inside loop)
 ***********************************************************************/

let matrix = [
  [1, 2],
  [3, 4],
  [5, 6]
];

for (let row of matrix) {
  for (let col of row) {
    console.log("Matrix value:", col);
  }
}



/***********************************************************************
 * 15. LOOP + OPERATORS (Arithmetic, Comparison, Logical)
 ***********************************************************************/

let data = [2, 7, 9, 12, 15];

for (let num of data) {
  let doubled = num * 2;  // arithmetic operator
  if (doubled > 15 && num !== 12) {  // logical + comparison
    console.log("Valid doubled value:", doubled);
  }
}



/***********************************************************************
 * 16. LOOP + CONDITIONALS + ARRAY METHODS
 ***********************************************************************/

let scores = [22, 55, 73, 84, 91];
let passed = [];

for (let s of scores) {
  if (s >= 50) {
    passed.push(s); // using array method inside loop
  }
}

console.log("Students who passed:", passed);



/***********************************************************************
 * 17. LOOPING STRINGS WITH for…of
 ***********************************************************************/

let word = "JavaScript";

for (let letter of word) {
  console.log(letter);
}



/***********************************************************************
 * 18. LOOPING WITH INDEX USING ENTRIES()
 ***********************************************************************/

for (let [index, value] of scores.entries()) {
  console.log(`Index ${index} → Value ${value}`);
}



/***********************************************************************
 * END OF FILE
 ***********************************************************************/
