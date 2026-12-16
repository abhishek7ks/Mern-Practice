// Q406 🟢 Promise chaining.

const checkLocation = (location) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof location === "string" && location !== "") {
                resolve(location);
            } else {
                reject(new Error("Please Enter Valid Location"));
            }
        }, 1000);
    });
};

const findDrive = (location) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Driver mil gya: ${location}`);
        }, 1000);
    })

};
const startRide = (driverMsg) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${driverMsg} Ride start hogyi`);
        }, 1000);
    })

};

checkLocation("")
    .then((loc) => {
        console.log(`1. Location Confirmed ${loc}`);
        return findDrive(loc)
    })
    .then((msg) => {
        console.log(`2. ${msg}`);
        return startRide(msg)
    })
    .then((finalmsg) => {
        console.log(`3 ${finalmsg}`);
    })
    .catch((err) => {
        console.log(`error   ${err.message}`);
    })