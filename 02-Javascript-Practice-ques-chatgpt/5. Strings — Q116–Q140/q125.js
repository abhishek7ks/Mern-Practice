// Q125 🟢 Character count karo.

let fruits = "Banana";

const charCounter = (str,Value) => {
  let count = 0;
  const clnstr = str.toLowerCase();
  const clnVal = Value.toLowerCase();

  for (let i = 0; i < clnstr.length; i++) {
    if (clnstr[i] === clnVal) {
      count++;
    }
  }
  return count
};

console.log(charCounter("BaNana","n"));
