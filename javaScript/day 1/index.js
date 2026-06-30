// There are 3 ways to declare a variable in JavaScript:

var name  = "argmax"
let age1 = 29
const city = "uk"

// 1. String — text, always in quotes
const username = "argmax_dev";
const greeting = 'Hello, world!';

// 2. Number — any number, no quotes
const age2 = 22;
const price = 4999.99;

// 3. Boolean — only two possible values
const isLoggedIn = true;
const hasPaid = false;


// null — intentionally empty
const porfilePicture = null;
console.log(porfilePicture)

// undefined — variable declared but no value assigned yet
let score1;
console.log(score1)


// To check what type something is, use typeof:
console.log(typeof "hello")
console.log(typeof 34)
console.log(typeof true)


// Part 3 — String operations
const firstName = "turki"
const lastName = "mars"

// Joining strings — called concatenation- old way
const fullName = firstName + " " + lastName
console.log(fullName)

// Better way — template literals (use backticks)
const message = `hello, ${firstName}! welcome.`;
console.log(message)


// Useful string properties
console.log(fullName.length);
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(fullName.includes("mars"));


// Part 4 — Math operators

const a = 10;
const b = 3;

console.log(a + b);  // 13  — addition
console.log(a - b);  // 7   — subtraction
console.log(a * b);  // 30  — multiplication
console.log(a / b);  // 3.33 — division
console.log(a % b);  // 1   — remainder (modulo)
console.log(a ** b); // 1000 — power (10³)


// Shorthand operators

let score = 0;
score = score + 10;  // long way
score += 10; // short way
score++;
score --;
console.log(score)



// Part 5 — Comparison operators
console.log(5 > 3);   // true
console.log(5 < 3);   // false
console.log(5 >= 5);  // true
console.log(5 <= 4);  // false

// Equality — this is important
console.log(5 == "5");  // true  — loose equality (BAD, avoid)
console.log(5 === "5"); // false — strict equality (GOOD, always use this)
console.log(5 !== 3);   // true  — strict not equal




