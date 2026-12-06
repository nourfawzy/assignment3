const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

app.post("/user", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  const { name, age, email } = req.body;

  // Check if email already exists
  for (const id in users) {
    if (users[id].email === email) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }
  }

  const id = Date.now().toString();

  // Add new user
  users[id] = {
    name,
    age,
    email,
  };

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.status(201).json({
    message: "User added successfully",
    user: users[id],
  });
});





app.patch("/user/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  const id = req.params.id;

  if (!users[id]) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  const { name, age, email } = req.body;

  // Update only the provided fields
  if (name !== undefined) users[id].name = name;
  if (age !== undefined) users[id].age = age;
  if (email !== undefined) users[id].email = email;

  // Save changes in JSON file
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.status(200).json({
    message: "User updated successfully",
    user: users[id],
  });
});



app.delete("/user/:id?", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  const id = req.params.id || req.body.id;

  // Check if ID exists
  if (!id || !users[id]) {
    return res.status(404).json({
      message: "User name not found",
    });
  }

  delete users[id];

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.status(200).json({
    message: "User deleted successfully",
  });
});



app.get("/user", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  res.status(200).json({
    message: "Users retrieved successfully",
    users: users,
  });
});



//// filter


app.get("/user/:id", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

  const id = req.params.id;

  // Check if user exists
  if (!users[id]) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json({
    message: "User found successfully",
    user: users[id],
  });
});