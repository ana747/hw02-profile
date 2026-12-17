const firstName = "Ana";
const city = "Tbilisi";
let age = 19;
let sessionsDone = 1;
const isStudent = true;

sessionsDone = sessionsDone + 1;

console.log(`
--- Profile Card ---
Name: ${firstName}
Age: ${age}
City: ${city}
Student: ${isStudent}
Sessions Done: ${sessionsDone}
`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
