const express = require("express");
const path = require("path");
const app = express();

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API: Add
app.get("/api/add", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.json({ result: a + b });
});

// API: Multiply
app.get("/api/multiply", (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  res.json({ result: a * b });
});

// Start server
app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});
