// Q260 🟢 Nested destructuring.

const order = {
  orderId: 501,
  customer: {
    name: "Abhishek",
    address: {
      city: "Meerut",
    },
  },
};

const {orderId, customer:{name,address:{city}}} = order;

console.log(orderId);

console.log(name);

console.log(city);