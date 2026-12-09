// Q396 🟢 Synchronous vs asynchronous code compare karo.

//Synchronous

console.log("Sync 1");
console.log("Sync 2");
console.log("Sync 3");

// asynchronous

console.log("Order Placed");
setTimeout(() => {
  console.log("Order @@2 Placed");
}, 2000);

console.log("Order 3 Placed");
