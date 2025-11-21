/************************************************************
 *  JAVASCRIPT STRINGS MASTERFILE
 * ----------------------------------------------------------
 *  Covers:
 *   ✔ How to create strings
 *   ✔ Escape characters
 *   ✔ String concatenation (+, +=)
 *   ✔ Template literals
 *   ✔ String methods (30+)
 *   ✔ Searching
 *   ✔ Extracting & slicing
 *   ✔ Replacing
 *   ✔ Operators + Conditionals with strings
 *   ✔ String loops
 *   ✔ Strings inside functions & classes
 *   ✔ Real-world examples
 ************************************************************/



/************************************************************
 * 1. STRING CREATION
 ************************************************************/
let str1 = "Hello";     // double quotes
let str2 = 'World';     // single quotes
let str3 = `Template`;  // backticks → template literal

console.log(str1, str2, str3);



/************************************************************
 * 2. ESCAPE CHARACTERS
 *  \"  → double quote
 *  \'  → single quote
 *  \\  → backslash
 *  \n  → new line
 *  \t  → tab
 ************************************************************/
let escaped = "He said: \"JavaScript is awesome!\" \nNew line text.";
console.log(escaped);



/************************************************************
 * 3. STRING LENGTH
 ************************************************************/
console.log("Hello".length); // 5



/************************************************************
 * 4. STRING CONCATENATION
 ************************************************************/
let a = "JavaScript";
let b = "Strings";

let combined = a + " " + b;  
console.log(combined);

a += " Programming";  // += operator
console.log(a);



/************************************************************
 * 5. TEMPLATE LITERALS (recommended)
 ************************************************************/
let name = "David";
let age = 26;

let intro = `My name is ${name} and I am ${age} years old.`;
console.log(intro);



/************************************************************
 * 6. STRING METHODS (EXTENSIVE)
 ************************************************************/

let text = "JavaScript String Methods";

/*************** 6.1 CASE CONVERSION *****************/
console.log(text.toUpperCase());  // ALL CAPS
console.log(text.toLowerCase());  // all lowercase

/*************** 6.2 SEARCHING STRINGS *****************/
console.log(text.indexOf("Script"));     // starting index
console.log(text.lastIndexOf("t"));      // last occurrence
console.log(text.includes("String"));    // true/false
console.log(text.startsWith("Java"));    // true
console.log(text.endsWith("Methods"));   // true

/*************** 6.3 EXTRACTING DATA *****************/
console.log(text.slice(0, 10));     // "JavaScript"
console.log(text.slice(-7));        // last 7 chars
console.log(text.substring(0, 10)); // similar to slice but no negatives
console.log(text.substr(0, 4));     // old method: "Java"

/*************** 6.4 REPLACEMENT *****************/
let replaced = text.replace("String", "Text");
console.log(replaced);

let replacedAll = "a+b+c".replaceAll("+", "-");
console.log(replacedAll);

/*************** 6.5 SPLITTING STRINGS *****************/
let words = text.split(" ");    // split by spaces
console.log(words);

/*************** 6.6 TRIMMING *****************/
let messy = "   hello world    ";
console.log(messy.trim());
console.log(messy.trimStart());
console.log(messy.trimEnd());

/*************** 6.7 REPEATING *****************/
console.log("Na".repeat(4)); // NaNaNaNa

/*************** 6.8 CHARACTER ACCESS *****************/
let s = "ABCDE";
console.log(s.charAt(0));     // A
console.log(s[1]);            // B
console.log(s.charCodeAt(2)); // ASCII code



/************************************************************
 * 7. STRING COMPARISON (operators)
 ************************************************************/
console.log("apple" === "apple");   // true
console.log("a" < "b");             // true (alphabetical order)
console.log("Hello" !== "hello");   // case-sensitive



/************************************************************
 * 8. CONDITIONALS WITH STRINGS
 ************************************************************/
let password = "pass123";

if (password.length < 6) {
    console.log("Too short!");
} else if (password.includes("123")) {
    console.log("Weak password!");
} else {
    console.log("Strong password");
}



/************************************************************
 * 9. LOOPS WITH STRINGS
 ************************************************************/
let loopStr = "HELLO";

// FOR LOOP
for (let i = 0; i < loopStr.length; i++) {
    console.log(loopStr[i]);
}

// FOR…OF LOOP
for (let char of loopStr) {
    console.log(char);
}



/************************************************************
 * 10. STRINGS IN FUNCTIONS
 ************************************************************/
function shout(message) {
    return message.toUpperCase() + "!!!";
}

console.log(shout("hello"));


/************************************************************
 * 11. STRINGS IN CLASSES
 ************************************************************/
class Message {
    constructor(text) {
        this.text = text;
    }

    countWords() {
        return this.text.split(" ").length;
    }

    contains(word) {
        return this.text.includes(word);
    }
}

let msg = new Message("JavaScript strings are powerful");
console.log(msg.countWords());
console.log(msg.contains("strings"));



/************************************************************
 * 12. STRING TRANSFORMATION USING OPERATORS
 ************************************************************/
let base = "Hello";
base += " World";      // concatenation
base = base + "!";     // + operator
console.log(base);



/************************************************************
 * 13. REAL-WORLD EXAMPLE — USERNAME VALIDATION
 ************************************************************/
function validateUsername(username) {
    if (username.length < 4) return "Too short";
    if (username.includes(" ")) return "No spaces allowed";
    if (!isNaN(username[0])) return "Cannot start with number";

    return "Valid username";
}

console.log(validateUsername("Dav"));
console.log(validateUsername("Da vid"));
console.log(validateUsername("1David"));
console.log(validateUsername("David"));



/************************************************************
 * 14. REAL-WORLD EXAMPLE — STRING SEARCH & FORMAT
 ************************************************************/
let email = "user@example.com";

if (email.includes("@") && email.endsWith(".com")) {
    console.log("Valid email format");
}



/************************************************************
 * 15. REAL-WORLD EXAMPLE — TITLE CASE FUNCTION
 ************************************************************/
function toTitleCase(sentence) {
    return sentence
        .toLowerCase()
        .split(" ")
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(" ");
}

console.log(toTitleCase("javaScript STRING methods are AMAZING"));



/************************************************************
 * 16. REAL-WORLD EXAMPLE — OOP + STRING MANIPULATION
 ************************************************************/
class Formatter {
    constructor(text) {
        this.text = text;
    }

    slugify() {
        // "Hello World JavaScript" → "hello-world-javascript"
        return this.text
            .toLowerCase()
            .trim()
            .replaceAll(" ", "-");
    }

    wordCount() {
        return this.text.split(" ").length;
    }
}

let blogTitle = new Formatter("  Learn JavaScript in 2025  ");
console.log(blogTitle.slugify());  
console.log(blogTitle.wordCount());
