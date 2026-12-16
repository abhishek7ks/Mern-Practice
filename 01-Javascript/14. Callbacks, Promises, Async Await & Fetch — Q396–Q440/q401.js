// Q401 🟢 Promise create karo.

const atmWithdrawl = new Promise((resolve, reject) => {
  const balance = 1000;
  const withdrawlAmout = 500;

  if ( withdrawlAmout > 0 && withdrawlAmout <= balance) {
    resolve(`Your Money is Being Withdrawl: ${balance - withdrawlAmout}`);
  } else {
    reject(`Please Enter a valid amount`);
  }
});

atmWithdrawl
  .then((msg) => console.log("Sucess", msg))
  .catch((err) => console.log("Failed", err));

  