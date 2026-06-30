// Part 1 — if / else
// Your code needs to make decisions. Is the user logged in? Is their age above 18? Did the payment succeed? That's all if/else.

const age1 = 20;
if(age1 >= 18){
    console.log("access granted")
} else {
    console.log("Acces denied")
}

// Part 2 — else if (multiple conditions)
const score = 72;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 75) {
  console.log("Grade: B");
} else if (score >= 60) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}
// Output: "Grade: C"

// Part 3 — Logical operators (and, or, not)
const isLoggedIn = true;
const hasPaid = false;
const age = 22;

// AND && — both must be true
if(isLoggedIn && hasPaid){
    console.log("Show dashboard")
} else {
    console.log("Go to payment page")
}
 // Output: "Show payment page" — because hasPaid is false

 // OR || — at least one must be true
 if(age < 30 || age > 60){
    console.log("Special pricing applied")
 } 
 

// NOT ! — flips true to false and vice versa
if (!isLoggedIn) {
  console.log("Please log in");
}
// isLoggedIn is true, !isLoggedIn is false — so this doesn't print


// Part 4 — The for loop
// A loop runs a block of code repeatedly. Instead of writing console.log 10 times, you write it once inside a loop.
for(i = 0; i < 5; i++){
    console.log(`step ${i}`)
}

// Part 5 — Looping over arrays
const skills = ["javascript", "react", "python", "rust"]
for(i = 0 ; i < skills.length; i++){
    console.log(`skills ${i + 1} ${skills[i]}`)
};

//