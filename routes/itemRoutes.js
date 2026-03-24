const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// POST /api/items — create a new item
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        status: "error",
        message: "Please provide a name for the item.",
      });
    }

    const item = await Item.create({ name });

    res.status(201).json({
      status: "success",
      message: "Item created successfully",
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

// GET /api/items — get all items
router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      count: items.length,
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

module.exports = router;
