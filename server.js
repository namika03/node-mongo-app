
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch(err => console.log("MongoDB connection error:", err.message));

const Message = mongoose.model("Message", {
  text: String
});

app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Node.js Application!</h1>
    <p>Node.js and MongoDB are running successfully.</p>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "Application is running" });
});

app.post("/message", async (req, res) => {
  const message = new Message({ text: req.body.text });
  await message.save();
  res.json({ message: "Saved successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
