// Q126 🟢 Spaces count karo.
//


let count = 0;
const spaceCounter = (word) => {
  for (let i = 0; i < word.length; i++) {
    if (word[i] === " ") {
      count++;
    }
  }
  return count;
};

console.log(spaceCounter(" JavaScript is A Time Waste Language" ));
