// Q128 🟢 Consonants count karo.

const consonantsCounter = (yourString) => {
  let vowels = "aeiou";
  let clnYourString = yourString.toLowerCase();
  let count = 0;

  for (let i = 0; i < clnYourString.length; i++) {
    let char = clnYourString[i];

    if(char >= "a" && "z" >= char && !vowels.includes(char)){
        count++;
    }
  }
  return count;
};

console.log(consonantsCounter("Abhishek123"));
