// // let add1 = 5 + 3;
// // let add2 = '5 '+ 3;

// // console.log("5 + 3 =", add1, "| '5' + 3 =", add2);


// // console.log("10 - 4 =", 10 - 4); 
// // console.log("6 * 7 =", 6 * 7);   
// // console.log("20 / 5 =", 20 / 5)



// // let david = 10;


// // console.log("postfix david:", david--); 
// // console.log("after postfix david:", david);
// // console.log("prefix david:", --david);
// // console.log("prefix david:", david--);  


// // let dave = 10
// // console.log("postfix david:", dave++); 
// // console.log("after postfix david:", dave);
// // console.log("prefix david:", ++dave);
// // console.log("prefix david:", dave++);  


// // // Basic assignment '='
// // let aVar = 7;       // assign 7 to aVar

// // // Compound assignments
// // aVar += 3;          // same as aVar = aVar + 3 -> now 10
// // // aVar /= 3;          // aVar = aVar / 3 -> 5
// // aVar -= 5;          // aVar = aVar - 5 -> 15
// // aVar *= 2;          // aVar = aVar * 2 -> now 20
// // console.log("Compound assignments result:", aVar);



// // let bVar;
// // let assigned = (bVar = 42); // assigned === 42 and bVar === 42
// // console.log("assignment returns value (assigned):", bVar);



// // Loose equality ==  (performs type coercion)
// console.log("'5' == 5:", '2' == 2);     // true — '5' coerced to number 5

// // Strict equality === (no coercion)
// console.log("'5' === 5:", '2' === 5);   // false — types differ

// // Inequality
// console.log("5 != '5':", 5 != '5');     // false (coerced equal)
// console.log("5 !== '5':", 5 !== '5');   // true

// // Greater than / less than (works for numbers, strings lexicographically)
// console.log("10 > 7:", 10 > 7);
// console.log("'b' > 'a' (lexicographic):", 'b' > 'a'); // true

// // Edge cases with NaN
// console.log("NaN === NaN:", NaN === NaN); // false — NaN is not equal to itself
// console.log("Number.isNaN(NaN):", Number.isNaN(NaN)); // true — proper check










// let age = 20;

// if (age >= 18) {       // condition is TRUE
//   console.log("You are an adult.");
// }


// let temperature = 40;

// if (temperature > 35) {
//   console.log("It is very hot!");
// } else {
//   console.log("Normal temperature.");
// }

let bag = 'red'

if (bag == 'blue') {
    console.log('i look demure', bag)
} else {
    console.log('lets just continue', bag)
}