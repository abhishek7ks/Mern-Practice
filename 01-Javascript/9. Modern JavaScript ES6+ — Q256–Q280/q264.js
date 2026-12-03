// Q264 🟢 Spread objects.

const user1 = {
    name: "abhishek",
    age: 23
}

const ghar = {
    city: "meerut",
    state: "up"
}

const newobj = { ...ghar, ...user1}

console.log(newobj);