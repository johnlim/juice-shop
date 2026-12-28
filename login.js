const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());
const client = new MongoClient("mongodb://localhost:27017");

app.post("/login", async (req, res) => {
  const user = await client.db("test").collection("users").findOne({
    username: req.body.username,
    password: req.body.password,
  });
  res.json({ ok: !!user });
});

app.listen(3000);
