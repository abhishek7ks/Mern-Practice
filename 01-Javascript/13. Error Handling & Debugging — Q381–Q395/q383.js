// Q383 🟢 Custom error throw karo.


const withdraw = (balance, amount) => {
    if( amount <= 0){
        throw new Error("Invalid Amount")
        
    } else if (amount > balance){
        throw new Error("Insufficient Balance");
        
    }
return balance-amount;
}

try {
   console.log(withdraw(5000, 1500));
} catch(err){
console.log(err.message);
console.log(err.name);
}  finally{
    console.log("First Run");
}

try{
    console.log(withdraw(5000, 8000));
}
catch(err){
 console.log(err.message);
console.log(err.name);
} finally{
    console.log("Second Run");
}
