const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// WRITE FILE
app.post("/write", (req, res) => {
  const content = req.body.content || "Hello from React!";

  fs.writeFile("example.txt", content, (err) => {
    if (err) {
      return res.status(500).json({ message: "Write failed" });
    }
    res.json({ message: "File written successfully!" });
  });
});

// READ FILE
app.get("/read", (req, res) => {
  fs.readFile("example.txt", "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Read failed" });
    }
    res.json({ content: data });
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
