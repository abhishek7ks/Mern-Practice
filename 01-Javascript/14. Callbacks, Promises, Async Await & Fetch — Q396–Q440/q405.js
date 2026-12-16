// Q405 🟢 `.finally()` use karo.

const uploadFile = (file) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (file <= 5) {
                resolve("File uploaded successfully!");
            } else {
                reject ( new Error("File Size Should In Between 1 to 5mb"));
            }
        }, 1500);
    });
};

uploadFile(55)
    .then((msg) => {
        console.log("Success:", msg);
    })
    .catch((err) => {
        console.log("Error:", err.message)
    })
    .finally(() => {
        console.log("Loader Off");
    })