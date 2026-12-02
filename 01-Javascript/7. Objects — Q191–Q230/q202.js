//  Q202 🟢 Spread with objects use karo.


const user = {
    name: "abhishek",
    age: 23,
    stack: "js"
}

const updatedUser = {
    ...user,
    job: "developer",
    year: 2025
}

console.log(updatedUser);