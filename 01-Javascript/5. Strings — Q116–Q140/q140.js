// Q140 🔴 Text tokenizer banao jo punctuation ko handle kare.

const isAlphaNum = (ch) => {
  return (
    (ch >= "a" && ch <= "z") ||
    (ch >= "A" && ch <= "Z") ||
    (ch >= "0" && ch <= "9")
  );
};

const tokenize = (str) => {
  let tokens = [];
  let word = "";

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (isAlphaNum(ch)) {
      // Case 1: Letter ya digit -> current word mein jodo
      word += ch;
    } else if (ch === " " || ch === "\t" || ch === "\n") {
      // Case 2: Space -> word complete hua, push karke reset karo
      if (word !== "") {
        tokens.push(word);
        word = "";
      }
    } else {
      // Case 3: Punctuation -> pehle word push karo, phir symbol alag se push karo
      if (word !== "") {
        tokens.push(word);
        word = "";
      }
      tokens.push(ch);
    }
  }

  // Aakhri word bacha ho toh push karo
  if (word !== "") {
    tokens.push(word);
  }

  return tokens;
};

console.log(tokenize("Hello, world! How are you?"));
// ["Hello", ",", "world", "!", "How", "are", "you", "?"]

console.log(tokenize("Node.js is fast (very fast)!"));
// ["Node", ".", "js", "is", "fast", "(", "very", "fast", ")", "!"]

console.log(tokenize("  Hi...   there? "));
// ["Hi", ".", ".", ".", "there", "?"]

console.log(tokenize(""));
// []