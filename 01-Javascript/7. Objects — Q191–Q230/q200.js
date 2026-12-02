// Q200 🟢 Array ko object map mein transform karo.

const arr =  [["db", "PostgreSQL"], ["port", 5432], ["active", true]];

const obj = Object.fromEntries(arr);

console.log(obj);