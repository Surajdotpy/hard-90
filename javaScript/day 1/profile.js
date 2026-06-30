// --- User profile script ---

const username = "argmax_dev";
const age = 22;
const city = "Agra";
const isLoggedIn = true;
const hourlyRate = 15; // USD per hour

// Calculate daily and monthly earnings
const hoursPerDay = 8;
const dailyEarning = hourlyRate * hoursPerDay;
const monthlyEarning = dailyEarning * 22; // 22 working days

// Display profile
console.log(`Username: ${username}`);
console.log(`Age: ${age}`);
console.log(`City: ${city}`);
console.log(`Logged in: ${isLoggedIn}`);
console.log(`Daily earning: $${dailyEarning}`);
console.log(`Monthly earning: $${monthlyEarning}`);

// Check eligibility
const minimumAge = 18;
console.log(`Is eligible: ${age >= minimumAge}`);
console.log(`Earns above $200/day: ${dailyEarning > 200}`);