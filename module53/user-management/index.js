import express from "express";
import cors from "cors";
import "dotenv/config";
const app = express();

app.use(cors());
const port = process.env.PORT || 4000;

const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@example.com",
  },
  {
    id: 3,
    name: "Charlie Davis",
    email: "charlie.davis@example.com",
  },
];

app.get("/", (req, res) => {
  res.send("Programming hero backend!");
});

app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(port, () => {
  console.log(`server running on port: ${port}`);
});
