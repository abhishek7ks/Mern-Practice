// Q259 🟢 Default destructuring values.

const det = {
    name: "abhishek",
}

const { name, role = "member"} = det

console.log(det.role);
console.log(role);

const query = {
    search: "nodejs"
}

const {search, page = 1, limit = 10} = query

console.log(search);
console.log(page);
console.log(limit);