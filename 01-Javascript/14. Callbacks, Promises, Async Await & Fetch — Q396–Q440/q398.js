// Q398 🟢 Callback with `setTimeout`.

const fetchuser = (name, callback) => {
  
    console.log("fetching user from db");
  
    setTimeout(() => {
    callback(name)
  }, 4000);
};



const showUserName = (name) => console.log("User loaded:", name)

fetchuser("abhishek", showUserName)

console.log("Other Work Continue");