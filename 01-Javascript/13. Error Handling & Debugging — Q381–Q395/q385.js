// Q385 🟢 `Error` object inspect karo.

const steptwo = () => {
  throw new Error("Step 2 fail ho gaya!");
};

const stepOne = () => {
  steptwo();
};

try {
  stepOne();
} catch (err) {
  console.log("Name:", err.name);
  console.log("Message:", err.message);
  console.log("Stack:\n", err.stack);
  console.log(Object.getOwnPropertyNames(err));
}
