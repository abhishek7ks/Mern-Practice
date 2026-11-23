// Q129 🟢 Words count karo.

let countWord = 1;

const wordCounter = (word) => {
    let clnWord = word.trim();
    for (let i = 0; i < clnWord.length; i++) {
        if (clnWord[i] !== " " && clnWord[i - 1] === " ") {
            countWord++;
        }
    }
    return countWord;
};

console.log(wordCounter(" abhishek kashyap    singh "));
