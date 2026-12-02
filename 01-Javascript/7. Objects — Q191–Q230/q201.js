// Q201 🟢 `Object.assign()` use karo.

const defaultConfig = { port: 3000, env: "dev" };
const prodConfig = { port: 8080, db: "PostgreSQL" };

const merge = Object.assign({},defaultConfig,prodConfig);

console.log(merge);