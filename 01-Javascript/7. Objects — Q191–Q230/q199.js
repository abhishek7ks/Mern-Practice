// Q198 🟢 `Object.entries()` practice.


const user = {
  name: "Abhishek",
  role: "Backend",
  city: "Meerut"
};

const values = Object.entries(user);

console.log(values[0]);
console.log(values[1]);
console.log(values[2]);

console.log(values[0][0]);
console.log(values[0][1]);