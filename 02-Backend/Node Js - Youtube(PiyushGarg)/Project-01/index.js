const express = require("express");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

// 1. HTML Route (Browser par webpage dekhne ke liye)
app.get("/users", (req, res) => {
  const html = `
    <ul>
      ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
  `;
  return res.send(html);
});

// 2. REST API: Saare users ka JSON data bhejne ke liye
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// 3. REST API: Same path (/api/users/:id) ke liye GET, PATCH aur DELETE ki grouping
app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
  })
  .patch((req, res) => {
    // TODO: Edit the user with id
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    // TODO: Delete the user with id
    return res.json({ status: "pending" });
  });

// 4. REST API: Naya user create karne ke liye
app.post("/api/users", (req, res) => {
  // TODO: Create new user
  return res.json({ status: "pending" });
});

// 5. Server ko port 8000 par start karna
app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`));