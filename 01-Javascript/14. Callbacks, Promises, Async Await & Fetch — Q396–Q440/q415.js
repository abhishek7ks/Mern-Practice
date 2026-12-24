// Q415 🟡 Convert callback API to Promise.

// Purani API (ise change nahi karna hai)
const getUserOld = (userId, callback) => {
    setTimeout(() => {
        if (userId > 0) {
            callback(null, { id: userId, name: "Rahul" });
        } else {
            callback(new Error("Invalid User ID!"), null);
        }
    }, 1000);
};

const getUserPromise = (user) => {
    return new Promise((resolve, reject) => {
        getUserOld(userId, (err, user) => {
            if (err) {
                return reject(err);
            }
            resolve(user);
        })
    })
}

getUserPromise(101)
    .then((user) => {
        console.log("user mil  gya:", user);
    })
    .catch((err) => {
        console.log("Error Mil Gya:", err.message);
    })