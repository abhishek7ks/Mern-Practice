// Q137 🟡 Sentence ke words reverse karo.

const wordsReverse = (str) => {
  let clnStr = str.trim();
  let result = [];
  let word = "";
  let reverse = [];

  for (let i = 0; i < clnStr.length; i++) {
    if (clnStr[i] !== " ") {
      word += clnStr[i];
    } else {
      result.push(word);
      word = "";
    }
  }
  if (word !== "") {
  result.push(word);
}

for(let j = result.length-1; j >= 0; j--){
            reverse.push(result[j])
}
return reverse
};

console.log(wordsReverse(" I Love JavaScript "));
