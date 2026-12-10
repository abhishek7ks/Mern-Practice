// Q397 🟢 Callback ka basic example.

// const proccess = (num,Callback) => {

  
//     return Callback(num);

// }

// const double = (n) => n*2;
// const square = (n) => n*n; 


// console.log(proccess(2,double));
// console.log(proccess(3,square));

const logging = (name,callback) => {

    console.log("Logging in:", name);

    return callback(name)
}

const welcome = (name) => console.log("Welcome :" , name);

logging("Abhishek",welcome)