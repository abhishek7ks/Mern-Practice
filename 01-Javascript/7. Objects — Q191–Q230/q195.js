// Q195 🟢 Computed property names use karo.

const myKey = "Port";

const dev = {
    server: "MongoDb",
    [myKey]: 3000
}

console.log(dev);