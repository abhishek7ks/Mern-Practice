// Q412 🟡 `Promise.any()`.

const payViaGpay = (isWorking, time) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isWorking) {
                resolve("Gpay Se Payment Done")
            } else {
                reject(new Error("Gpay Server Down"))
            }
        }, time)
    })
}

const payViaPhonepe = (isWorking, time) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isWorking) {
                resolve("PhonePe Se Payment Done")
            } else {
                reject(new Error("PhonePe Server Down"))
            }
        }, time);
    })
}

const payViaPaytm = (isWorking, time) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isWorking) {
                resolve("Paytm Se Payment Done")
            } else {
                reject(new Error("Paytm Server Down"))
            }
        }, time);
    })
}

Promise.any([payViaGpay(false,500),payViaPhonepe(false,1200),payViaPaytm(false,2000)])
.then((result) => {
    console.log("Payment Success:", result);
})
.catch((err) => {
    console.log("Payment Failed:", err.message);
    console.log("Payment Failed:", err.errors);
})