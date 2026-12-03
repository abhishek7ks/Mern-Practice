// Q265 🟢 Optional chaining.

const user1 = {
    name: "Abhishek",
    profile: {
        email: "Abhishek@gmail.com",
        orders: [1,2,3,4]
    }
}

const user2 = {
    name: "Abhishek",
    
}

console.log(user1.profile?.email);
console.log(user1.profile?.orders[0]);

console.log(user2.profile?.email);
console.log(user2?.orders?.[0]);