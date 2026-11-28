// Q139 🔴 Custom replaceAll() logic implement karo.

const customReplaceAll = (str, target, replacement) => {
  if (target === "") return str;

  let result = "";
  let i = 0;

  while (i < str.length) {
    let isMatch = true;

    // 1. Check karo ki current index 'i' se target match ho raha hai ya nahi
    for (let j = 0; j < target.length; j++) {
      if (str[i + j] !== target[j]) {
        isMatch = false;
        break;
      }
    }

    // 2. Match mila toh replacement jodo aur target jitna aage jump karo
    if (isMatch) {
      result += replacement;
      i += target.length;
    } else {
      // 3. Match nahi mila toh normal character jodo aur 1 step aage badho
      result += str[i];
      i++;
    }
  }

  return result;
};

console.log(customReplaceAll("I love JS, JS is fun", "JS", "Node")); // "I love Node, Node is fun"
console.log(customReplaceAll("banana", "a", "o"));                   // "bonono"
console.log(customReplaceAll("aaa", "aa", "b"));                     // "ba"