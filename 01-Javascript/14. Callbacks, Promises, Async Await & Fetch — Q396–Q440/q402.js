// Q402 🟢 Promise resolve/reject.

const verifyOtp = (otp) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (otp === "9389") {
        resolve("Otp Verified");
      } else {
        reject("Please Enter Correct otp");
      }
    }, 1500);
  });
};

verifyOtp("9389")
  .then((msg) => console.log("Sucess", msg))
  .catch((err) => console.log("Fail", err));

verifyOtp("0000")
  .then((msg) => console.log("Sucess", msg))
  .catch((err) => console.log("Fail", err));
