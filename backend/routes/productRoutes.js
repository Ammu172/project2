const express = require("express");
const router = express.Router();
const db = require("../db");

// GET PRODUCTS
router.get("/", (req, res) => {
  db.query("SELECT * FROM products", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// ADD PRODUCT
router.post("/", (req, res) => {
  const { name, price, image } = req.body;

  db.query(
    "INSERT INTO products (name, price, image) VALUES (?, ?, ?)",
    [name, price, image],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Product added" });
    }
  );
});

module.exports = router;
