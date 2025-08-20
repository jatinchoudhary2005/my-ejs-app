const express = require("express");
const app = express();
const path = require("path");
const port = 8080;

// view engine
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// static files
app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.render("home", { name: "Jatin" });
});

app.get("/profile", (req, res) => {
  const user = { name: "Asha", age: 20 };
  res.render("profile", { user });
});

app.get("/fruits", (req, res) => {
  res.render("fruits", { fruits: ["Apple", "Mango", "Banana"] });
});

app.get("/check", (req, res) => {
  res.render("condition", { age: 17 });
});

app.get("/instagram", (req, res) => {
  const posts = [
    { user: "Jatin", caption: "Good morning", likes: 15 },
    { user: "Asha", caption: "Nice weather", likes: 30 },
    { user: "Ravi", caption: "Coding day!", likes: 25 }
  ];
  res.render("instagram", { posts });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});