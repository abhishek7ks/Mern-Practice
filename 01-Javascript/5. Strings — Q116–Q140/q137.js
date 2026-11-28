// Q137 🟡 Sentence ke words reverse karo.

const wordsReverse = (str) => {
let clnStr = str.trim();
let result = [];
let words = [];


for(let i = 0; i < clnStr.length; i++){
if(clnStr[i] = 0 || clnStr[i-1] === " "){
   words.push(clnStr[i])
  
}
}
return result
}

console.log(wordsReverse(" I Love JavaScript "));