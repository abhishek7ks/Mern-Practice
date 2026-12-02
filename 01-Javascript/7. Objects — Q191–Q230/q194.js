// Q194 🟢 Object methods banao.

const user = {

    name: "abhishek",
    stack: "node.js",

    introduce(yourname){
        console.log(`My Name is ${this.name} and I am ${this.stack} developer ${yourname}`);
    }
}

user.introduce("God")