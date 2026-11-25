// Q132 🟡 Duplicate characters find karo.

const dupCharFind = (str) => {
  let cleanStr = str.toLowerCase();
  let result = [];

  for (let i = 0; i < cleanStr.length; i++) {
    for (let j = i + 1; j < cleanStr.length; j++) {
      if (cleanStr[i] === cleanStr[j]) {
        if (cleanStr[j] !== " " && !result.includes(cleanStr[j])) {
          result.push(cleanStr[i]);
        }
      }
    }
  }
  return result
};

console.log(dupCharFind("Banana"));
