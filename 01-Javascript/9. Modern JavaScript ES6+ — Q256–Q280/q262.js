// Q262 🟢 Rest operator with objects.

const user = {
    id: 7,
    role: "dev",
    pass: "jsj",
    secret: "ddd",
    age: 23
}

const {pass,secret,...all} = user;

console.log(all);