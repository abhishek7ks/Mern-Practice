// Q399 🟢 Callback hell ka example.

setTimeout(() => {
    console.log("Paani Ubala");
    setTimeout(() => {
        console.log("CHai patti daali");
        setTimeout(() => {
            console.log("Chai ready");
        }, 1000);
    }, 1000);
}, 1000);
