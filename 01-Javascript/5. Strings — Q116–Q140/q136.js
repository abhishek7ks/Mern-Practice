// Q136 🟡 Run-length encoding implement karo.

const runLengthEncoding = (str) => {
  let count = 1;
  let clnStr = str;
  let result = "";

  for (let i = 0; i < clnStr.length; i++) {
    if (clnStr[i] === clnStr[i + 1]) {
      count++;
    } else {
      result += count + clnStr[i];
      count = 1;
    }
  }

  return result;
};




const decoding = (str) => {
  let result = "";
  let numStr = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "0" && str[i] <= "9") {
      numStr += str[i];
    } else {
      let count = Number(numStr);
      for (let j = 0; j < count; j++) {
        result += str[i];
      }
      numStr = "";
    }
  }
  return result;
};

const original = "AAAbbAAaaWW";
const encode = runLengthEncoding(original);
const decode = decoding(encode);

console.log("Original:", original); // "AAAABBBCCDAA"
console.log("Encoded: ", encode); // "4A3B2C1D2A"
console.log("Decoded: ", decode); // "AAAABBBCCDAA"
console.log("Match?:  ", original === decode); // true
