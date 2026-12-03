// Q261 🟢 Rest operator with arrays.

const techStack = ["Node.js", "Express", "PostgreSQL", "Redis", "Docker"];

const [first, second, ...all] = techStack

console.log(first);
console.log(second);
console.log(all);