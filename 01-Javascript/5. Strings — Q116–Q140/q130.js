// Q130 🟢 First letter uppercase karo.

const firstLetterUp = (sentence) => {
let result = ""
    let clnSentence = sentence.trim();
    for(let i = 0; i<clnSentence.length; i++){
     if(i === 0){
             result = result + clnSentence[i].toUpperCase();
        } else{
          result = result + clnSentence[i].toLowerCase();
        }

    }
    return result;
}

console.log(firstLetterUp("hello world from india"));