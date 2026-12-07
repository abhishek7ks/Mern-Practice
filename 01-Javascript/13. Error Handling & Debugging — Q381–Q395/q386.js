// Q386 🟢 Synchronous error handle karo.

const safeDivide = (a, b) => {
  if (b === 0) {
    throw new Error("Zero se divide nahi kar sakte");
  }

  return a / b;
};

const pairs = [
  [10, 2],
  [20, 0],
  [30, 5],
];

for (const [a, b] of pairs) {
  try {
    const result = safeDivide(a, b);
    console.log("result:", result);
  } catch (err) {
    console.log("Error:", err.message);
  }
}
