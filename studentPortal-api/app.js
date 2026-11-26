const express = require("express");

const app = express();

app.use(express.json());

const users = [
  {
    id: 1,
    email: "student@test.com",
    password: "Student123!",
    name: "Mary Student",
    role: "student",
  },
  {
    id: 2,
    email: "teacher@test.com",
    password: "Teacher123!",
    name: "Mr Teacher",
    role: "teacher",
  },
  {
    id: 3,
    email: "admin@test.com",
    password: "Admin123!",
    name: "Portal Admin",
    role: "admin",
  },
];

function validateLogin(req) {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return "Email and password are required";
  }

  if (!email.includes("@")) {
    return "Email must be valid";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  return null;
}

app.post("/login", (req, res) => {


  const error = validateLogin(req, res);

  if (error) {
    return res.status(400).json({ error });
  }

  const { email, password } = req.body;

  const user = users.find(
    (user) => user.email === email && user.password === password
  );

  if (!user) {
    return res.status(401).json({
      error: "Invalid email or password",
    });
  }

  res.status(200).json({
    message: "Login successful",
    token: `fake-jwt-token-for-${user.role}`,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

module.exports = app;