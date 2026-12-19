// Q410 🟡 `Promise.allSettled()`.

// function createCounter() {
//   let count = 0; // Bahar wale function ka private variable

//   return function () {
//     count++;
//     console.log(count);
//   };
// }

// const c1 = createCounter(); // Naya backpack #1 bana (count = 0)
// const c2 = createCounter(); // Bilkul alag backpack #2 bana (count = 0)

// c1(); // Backpack #1: 0 -> 1  ➡️ Output: 1
// c1(); // Backpack #1: 1 -> 2  ➡️ Output: 2
// c2(); // Backpack #2: 0 -> 1  ➡️ Output: 1 (c1 se koi lena-dena nahi!)

const checkWifi = () => {

  return new Promise((resolve) => {
    setTimeout(() => {
 resolve("Wifi Connected")
    }, 1000)
   
  })
}

const checkBluetooth = (isOn) => {

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isOn) {
        resolve("Bluetooth Connected")
      } else {
        reject(new Error("Bluetooth Off hai !"))
      }
    }, 1500)
  })
}

const checkBattery = (battery) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Battery ${battery} % `)
    }, 500)

  })
}

Promise.allSettled([checkWifi(), checkBluetooth(true), checkBattery(90)])
  .then((results) => {
    console.log("Full Report:", results);
    results.forEach((items) => {
      if (items.status === "fulfilled") {
        console.log("Pass:", items.value);
      } else {
        console.log("Fail:", items.reason.message);
      }
    })
  })