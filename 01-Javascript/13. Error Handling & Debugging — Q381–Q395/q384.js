// Q384 🟢 Built-in error types identify karo.

// 1. ReferenceError
try {
  console.log(city); // 'city' banaya hi nahi
} catch (err) {
  console.log(err.name, "->", err.message);
}

try {
  const user = null;
  console.log(user.name);
} catch (err) {
  console.log(err.name, "->", err.message);
}

try {
  console.log(JSON.parse("{galat}"));
} catch (err) {
  console.log(err.name, "->", err.message);
}

// 4. RangeError
try {
  new Array(-5); // Negative length allowed nahi hai -> RangeError!
} catch (err) {
  if (err instanceof RangeError) {
    console.log("RangeError pakda ->", err.message);
  } else {
    console.log("Koi aur error ->", err.name);
  }
}
