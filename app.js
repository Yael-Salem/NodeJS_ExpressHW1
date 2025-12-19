/*
שמות מגישים: יאיל סאלם וליאון מברין
 */
const express = require("express");

const app = express();
const port = 3000;

// Hello1 Middleware
const hello1 = (req, res, next) => {
  console.log("Hello1");
  next();
};

//Middleware used for file path '/users'
const userMiddleware = (req, res, next) => {
  res.send("<h1>Middleware for users</h1>");
};

// Hello2 Middleware
const hello2 = (req, res, next) => {
  console.log("Hello2");
  next();
};

// Middleware used for all other file paths
const generalMiddleware = (req, res, next) => {
  res.send("<h1>General Middleware</h1>");
};

app.use("/users", hello1);
app.use("/users", userMiddleware);
app.use(hello2);
app.use(generalMiddleware);

app.get("/users", (req, res) => {
  res.send("Users page");
});

app.get("/", (req, res) => {
  res.send("Home page");
});

app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
