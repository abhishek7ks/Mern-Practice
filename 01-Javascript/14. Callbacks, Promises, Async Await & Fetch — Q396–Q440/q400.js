// Q400 🟢 Callback hell refactor karo.

const boilwater = () => {
    console.log("Paani Ubala");
    setTimeout(addtealeaves,3000);
}

const addtealeaves = () => {
    console.log("Chai patti daali");
    setTimeout(servetea , 2000);

}

const servetea = () => {
    console.log("Chai ready");
}

setTimeout(() => {
 boilwater()
},1000)