// Q133 🟡 Most frequent character find karo.

const mostFreqChar = (str) => {
  let cleanStr = str.toLowerCase().trim();
  let maxChar  = ""
  let maxCount = 0;
  for(let i = 0; i < cleanStr.length; i++){

    if (cleanStr[i] === " ") continue;
    let count = 1;

    for(let j = i + 1; j < cleanStr.length; j++){
      if(cleanStr[i] === cleanStr[j]){
        count++
        
      }
      if(count > maxCount){
         maxCount = count;
         maxChar = cleanStr[i]
      }
    }

  }

return maxChar;

};

console.log(mostFreqChar(" Banana "));


