// Q411 🟡 `Promise.race()`.

const findUber = (time) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Uber Mil Gyi")
        }, time)
    })
}

const findOla = (time) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Ola Mil gyi")

        }, time)
    })
}

const timeout = (time) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Koi Cab Nahi Mili - Timeout!"))
        },time)
    })
}

Promise.race([findUber(5000),findOla(3000),timeout(1000)])
.then((results) => {
console.log("Results", results);
})
.catch((err) => {
    console.log("Error", err.message);
})