// Q127 🟢 Vowels count karo.






const vowelsCounter = (yourString, vowels = "AEiou") => {
let count = 0;
let clnvowels = vowels.toLowerCase();
let clnyourString = yourString.toLowerCase();

for (let i = 0; i < clnyourString.length; i++) {
  for (let j = 0; j < clnvowels.length; j++) {
    if (clnyourString[i] === clnvowels[j]) {
      count++;
      break;
    }
  }
  
}
return count;

}


console.log(vowelsCounter("Abhishek kashyap" ));
console.log(vowelsCounter("Nitin Sharma" ));