const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const filePath = "./users.json";

// helper functions
const readUsers = () => {
  return JSON.parse(fs.readFileSync(filePath));
};

const writeUsers = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

//////////////////////////////////////////////
// 1. Add User
app.post("/user", (req, res) => {
  const users = readUsers();
  const { name, age, email } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) return res.json({ message: "Email already exists" });

  const newUser = {
    id: Date.now(),
    name,
    age,
    email
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ message: "User added", user: newUser });
});

//////////////////////////////////////////////
// 2. Update User
app.patch("/user/:id", (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);
  if (!user) return res.json({ message: "User not found" });

  Object.assign(user, req.body);

  writeUsers(users);
  res.json({ message: "Updated", user });
});

//////////////////////////////////////////////
// 3. Delete User
app.delete("/user/:id", (req, res) => {
  let users = readUsers();
  const id = Number(req.params.id);

  users = users.filter(u => u.id !== id);

  writeUsers(users);
  res.json({ message: "Deleted" });
});

//////////////////////////////////////////////
// 4. Get User by Name
app.get("/user/getByName", (req, res) => {
  const users = readUsers();
  const { name } = req.query;

  const user = users.find(u => u.name === name);
  res.json(user || { message: "Not found" });
});

//////////////////////////////////////////////
// 5. Get All Users
app.get("/user", (req, res) => {
  const users = readUsers();
  res.json(users);
});

//////////////////////////////////////////////
// 6. Filter by Age
app.get("/user/filter", (req, res) => {
  const users = readUsers();
  const { minAge } = req.query;

  const filtered = users.filter(u => u.age >= minAge);
  res.json(filtered);
});

//////////////////////////////////////////////
// 7. Get User by ID
app.get("/user/:id", (req, res) => {
  const users = readUsers();
  const id = Number(req.params.id);

  const user = users.find(u => u.id === id);
  res.json(user || { message: "Not found" });
});

//////////////////////////////////////////////

app.listen(3000, () => {
  console.log("Server running on port 3000");
});