// Q203 🟢 Shallow copy vs reference



const user = {
  name: "Abhishek",
  address: { city: "Meerut" }
};

// // 1. Shallow copy test
// const shallow = { ...user };
// shallow.address.city = "Delhi";
// console.log("Shallow ke baad original city:", user.address.city);

// 2. Deep copy test
const deep = structuredClone(user);
deep.address.city = "Noida";
console.log("Deep ke baad original city:", user.address.city);
console.log(deep);