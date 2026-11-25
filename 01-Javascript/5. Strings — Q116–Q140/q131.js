// Q131 🟢 Every word capitalize karo.

const everyWordCapitalize = (sentence) => {
let result = ""
let cleanSentence = sentence.trim();
for(let i = 0; i < cleanSentence.length; i++){
    if(i === 0 || cleanSentence[i-1] === " "){
       result = result + cleanSentence[i].toUpperCase();
    } else{
        result = result + cleanSentence[i].toLowerCase();
    }
}

return result;
}

console.log(everyWordCapitalize(" hello World HI abhi d ream hisfis "));