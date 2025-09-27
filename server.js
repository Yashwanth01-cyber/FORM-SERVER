const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Set EJS as the view engine
app.set("view engine", "ejs");

// Route for form
app.get("/", (req, res) => {
  res.render("index"); // renders views/index.ejs
});

// Route for handling form submission
app.post("/submit", (req, res) => {
  const { name, message } = req.body;
  res.render("result", { name, message });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
