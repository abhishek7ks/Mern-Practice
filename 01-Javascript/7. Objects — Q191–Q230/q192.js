// Q192 🟢 Properties read/update/delete karo.

// Q191 🟢 Object create karo.

const details = {
    name: "Abhishek",
    age: 23,
    country: "india"
}

console.log(details);

console.log(details["age"]);

details["age"] = 25

console.log(details.age);

delete details.country;
console.log(details);

details.role = "backend";
console.log(details);