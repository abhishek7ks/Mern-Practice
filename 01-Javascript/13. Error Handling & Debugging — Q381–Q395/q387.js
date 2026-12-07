// Q387 🟢 Async error handle karo.

const fetchOrder = (orderId) => {
  if (orderId <= 0) {
    return Promise.reject(new Error("Invalid Order ID!"));
  }
  return Promise.resolve({ id: orderId, status: "Delivered" });
};

const getOrder = async (id) => {
  try {
    const order = await fetchOrder(id);
    console.log("Order mila:", order);
  } catch (err) {
    console.log("Order Error:", err.message);
  }
};

getOrder(101);
getOrder(-5);