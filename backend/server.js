const express = require("express");
const cors = require("cors");   // 👈 ADD HERE (top)

const app = express();

// 👇 MIDDLEWARE (VERY IMPORTANT)
app.use(cors());                // 👈 ADD HERE
app.use(express.json());

// 👇 YOUR ROUTES (already present)
app.get("/api/products", (req, res) => {
  res.json([
    {
      name: "Laptop",
      price: 50000,
      image: "https://via.placeholder.com/150"
    },
    {
      name: "Mobile",
      price: 20000,
      image: "https://via.placeholder.com/150"
    },
    {
      name: "Headphones",
      price: 3000,
      image: "https://via.placeholder.com/150"
    }
  ]);
});

// Example login route (you may already have this)
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "test@gmail.com" && password === "123456") {
    return res.json({ token: "dummy-token" });
  } else {
    return res.status(401).json({ message: "Invalid credentials" });
  }
});

// 👇 VERY BOTTOM (REPLACE your old app.listen)
app.listen(5000, "0.0.0.0", () => {
  console.log("🚀 Server running on port 5000");
});
