// Q403 🟢 `.then()` use karo.

const getRawName = (name) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof name === "string") {
                resolve(name);
            } else reject("Please Enter A Valid Name");
        }, 2000);
    });
};

getRawName(" abhisHek ")
    .then((rawname) => {
        console.log("Rawname", rawname);
        return rawname.trim();
    })

    .then((trimname) => {
        console.log("Rawname", trimname);
        return trimname.toUpperCase();
    })

    .then((finalname) => {
        console.log("Final Name is ", finalname);
    })
    .catch((err) => console.log("Please Enter Valid name", err));
