// Q134 🟡 Anagram checker banao.

// s i l e n t = l i s t e n

const anagramChecker = (str1, str2) => {
  let clnStr1 = str1.toLowerCase().trim();
  let clnstr2 = str2.toLowerCase().trim().split("");
  const result = [];

  if (clnStr1.length !== clnstr2.length) {
    return `Your String is Not Anagram`;
  }

  for (let i = 0; i < clnStr1.length; i++) {
    for (let j = 0; j < clnstr2.length; j++) {
      if (clnStr1[i] === clnstr2[j]) {
        result.push(clnstr2[j]);
        clnstr2[j] = "";
        break;
      }
    }
  }

  if (result.length === clnStr1.length) {
    return `Your String is Anagram : ${str2}`;
  } else {
    return `Your String is Not Anagram`;
  }
};

console.log(anagramChecker("listen", "silent"));
