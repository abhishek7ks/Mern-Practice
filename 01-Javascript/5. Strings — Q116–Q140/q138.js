// Q138 🟡 Longest word find karo.

const longestWord = (str) => {
  let word = "";
  let words = [];

  // Step 1: Saare words alag karke array mein daalo
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      word += str[i];
    } else if (word !== "") {
      words.push(word);
      word = "";
    }
  }

  // Aakhri word push karo
  if (word !== "") {
    words.push(word);
  }

  // Step 2: Har word ki length 'longest' se compare karo
  let longest = "";

  for (let j = 0; j < words.length; j++) {
    if (words[j].length > longest.length) {
      longest = words[j];
    }
  }

  return longest;
};

console.log(longestWord("i love javascript")); // "javascript"
console.log(longestWord("javascript love i")); // "javascript"
console.log(longestWord("  hello   world  ")); // "hello"
console.log(longestWord(""));                  // ""