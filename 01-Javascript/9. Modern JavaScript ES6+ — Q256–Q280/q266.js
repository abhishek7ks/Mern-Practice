// Q266 🟢 Nullish coalescing.

const setting = {
    theme: null,
    retryCount: 0,
    Notification: false,
    port: ""

}

console.log(setting.theme?? "dark");
console.log(setting.retryCount?? "15");
console.log(setting.Notification?? "sending");
console.log(setting.port?? "3000");