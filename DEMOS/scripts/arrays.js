/***********************************************************************
 *  JAVASCRIPT ARRAYS — FULL TUTORIAL WITH DEEP EXPLANATIONS
 *
 *  Covered:
 *   - What arrays are
 *   - Creating arrays
 *   - Accessing items
 *   - Modifying items
 *   - Array operators (spread, rest, assignment, comparison quirks)
 *   - Conditionals with arrays
 *   - Array methods (push, pop, map, filter, reduce…)
 *   - Arrays in functions, variables, classes, methods
 *   - Using operators + conditionals with arrays
 ***********************************************************************/



/***********************************************************************
 * 1. WHAT IS AN ARRAY?
 * ---------------------------------------------------------------------
 *  An array is an ordered list of values.
 *  Arrays can hold:
 *     number, string, boolean, object, arrays, functions... anything.
 ***********************************************************************/

let arr = [10, 20, 30, 40];
console.log(arr);



/***********************************************************************
 * 2. ARRAY CREATION METHODS
 ***********************************************************************/

// Literal method
let numbers = [1, 2, 3];

// Using "new Array" (not recommended usually)
let fruits = new Array("mango", "orange", "banana");

// Empty array
let emptyList = [];

console.log(numbers, fruits, emptyList);



/***********************************************************************
 * 3. ACCESSING ARRAY ELEMENTS
 ***********************************************************************/

console.log(numbers[0]); // 1
console.log(fruits[2]);  // banana

// Access last element
console.log(numbers[numbers.length - 1]); // 3



/***********************************************************************
 * 4. MODIFYING ARRAY ITEMS
 ***********************************************************************/

numbers[1] = 22; // change 2 → 22
numbers[3] = 99; // can overwrite

console.log(numbers);



/***********************************************************************
 * 5. ARRAY WITH OPERATORS
 ***********************************************************************/

/*****************************
 *  A. Spread operator (...)
 *****************************/
let moreNumbers = [...numbers, 44, 55];
console.log(moreNumbers);


/*****************************
 *  B. Rest operator (...)
 *****************************/
function collect(...items) {
  return items;
}
console.log(collect(1, 2, 3, "hello"));


/*****************************
 *  C. Assignment operators with arrays
 *****************************/

let base = [10, 20];
base[0] += 5;   // 10 + 5 → 15
base[1] *= 2;   // 20 * 2 → 40

console.log(base);


/*****************************
 *  D. Comparison operators with arrays
 *  NOTE: Arrays are objects → comparison checks reference!
 *****************************/
let a1 = [1, 2];
let a2 = [1, 2];

console.log(a1 == a2);  // false (different memory)
console.log(a1 === a2); // false

let sameRef = a1;
console.log(a1 === sameRef); // true (same reference)



/***********************************************************************
 * 6. CONDITIONALS WITH ARRAYS
 ***********************************************************************/

// Check if array is empty
let ages = [];

if (ages.length === 0) {
  console.log("Array is empty.");
}

// Condition inside array
let scores = [30, 55, 80, 95];

let passed = [];

for (let s of scores) {
  if (s >= 50) {
    passed.push(s);
  }
}

console.log("Passed students:", passed);


/***********************************************************************
 * 7. USING TERNARY WITH ARRAYS
 ***********************************************************************/

let list = [10, 20, 30];

let status = list.length > 0 ? "Not empty" : "Empty";
console.log(status);



/***********************************************************************
 * 8. SHORT-CIRCUIT CONDITIONALS WITH ARRAYS
 ***********************************************************************/

let users = ["Ada", "John"];

users.length > 0 && console.log("Users exist");

[] || console.log("This runs only when left side is falsy");



/***********************************************************************
 * 9. OPTIONAL CHAINING WITH ARRAYS
 ***********************************************************************/

let items = [{ name: "Book" }, null, { name: "Laptop" }];

console.log(items[0]?.name);   // Book
console.log(items[1]?.name);   // undefined (no error)



/***********************************************************************
 * 10. NULLISH COALESCING WITH ARRAYS
 ***********************************************************************/

let inputArray = null;

let finalList = inputArray ?? [1, 2, 3];  // default array

console.log(finalList);



/***********************************************************************
 * 11. ARRAY METHODS — THE HEART OF ARRAYS
 ***********************************************************************/

/************************************
 * PUSH — add to end
 ************************************/
let arrA = [1, 2];
arrA.push(3); // arrA = [1,2,3]

/************************************
 * POP — remove from end
 ************************************/
arrA.pop(); // arrA = [1,2]

/************************************
 * UNSHIFT — add to start
 ************************************/
arrA.unshift(0);

/************************************
 * SHIFT — remove from start
 ************************************/
arrA.shift();

/************************************
 * MAP — transform each value
 ************************************/
let nums = [1, 2, 3];
let doubled = nums.map(n => n * 2);
console.log(doubled);

/************************************
 * FILTER — keep items that pass a condition
 ************************************/
let highScores = scores.filter(s => s >= 60);
console.log(highScores);

/************************************
 * REDUCE — accumulate/total items
 ************************************/
let sum = nums.reduce((acc, val) => acc + val, 0);
console.log("Sum:", sum);

/************************************
 * FIND — return first match
 ************************************/
let found = scores.find(v => v > 80);
console.log(found);

/************************************
 * INCLUDES — check if exists
 ************************************/
console.log(nums.includes(2)); // true



/***********************************************************************
 * 12. ARRAYS INSIDE FUNCTIONS
 ***********************************************************************/

function filterAdults(array) {
  return array.filter(age => age >= 18);
}

console.log(filterAdults([12, 17, 18, 25, 30]));



/***********************************************************************
 * 13. ARRAYS INSIDE CLASSES & METHODS
 ***********************************************************************/

class StudentList {
  constructor() {
    this.students = [];
  }

  add(name) {
    if (name.length > 0) {
      this.students.push(name);
    }
  }

  remove(name) {
    this.students = this.students.filter(n => n !== name);
  }

  hasStudent(name) {
    return this.students.includes(name);
  }

  print() {
    console.log("Students:", this.students);
  }
}

let classA = new StudentList();

classA.add("David");
classA.add("Chinedu");
classA.add("Amara");

classA.print();

console.log("Contains David?", classA.hasStudent("David"));

classA.remove("David");

classA.print();



/***********************************************************************
 * 14. USING OPERATORS + CONDITIONALS TOGETHER WITH ARRAYS
 ***********************************************************************/

let data = [5, 10, 15, 20, 25];

for (let i = 0; i < data.length; i++) {
  if (data[i] % 2 === 0) {
    console.log(`${data[i]} is even.`);
  } else {
    console.log(`${data[i]} is odd.`);
  }
}

let evens = data.filter(v => v % 2 === 0);
let odds  = data.filter(v => v % 2 !== 0);

console.log("Even numbers:", evens);
console.log("Odd numbers:", odds);



/***********************************************************************
 * END OF FILE
 ***********************************************************************/
