// Q404 🟢 `.catch()` use karo.

const checkAge = (age) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (typeof age === "number") {
        resolve(age);
      } else {
        reject(new Error("Please Enter A Valid Age"));
      }
    }, 1000);
  });
};

checkAge(23)
  .then((age) => {
    if (age <= 18) {
      throw new Error("Under 18 not allowed!");
    }
    return age;
  })

  .then((validAge) => {
    console.log("Access granted! Age:", validAge);
  })
  .catch((err) => {
    console.log("Error", err.message);
  });
