// Q381 🟢 `try/catch` use karo.

const parseUserData = (jsonString) => {
  try {
    const data = JSON.parse(jsonString);
    console.log(data?.name);
    console.log(data?.age);
  } catch (err) {
    console.log("invalid Json", err.name);
    console.log(err.message);
  }
};

parseUserData('{"name": "Abhishek", "age": 23}');
parseUserData("{name: Abhishek}");
