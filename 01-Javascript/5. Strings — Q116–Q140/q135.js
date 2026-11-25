// Q135 🟡 String compression implement karo.

const strCompression = (str) => {
let clnStr = str.trim();
let result = ""
let count = 1;

for(let i = 0; i < clnStr.length; i++){
    
if(clnStr[i] === clnStr[i+1]){
   count++ 
    
} else{
    result += clnStr[i] + count
    count = 1;
}
 
}

return result.length > clnStr.length ? clnStr:result;
}

console.log(strCompression("AAaa"));