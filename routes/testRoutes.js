const express = require("express");
const router = express.Router();

// GET /api/test — health check with timestamp
router.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API is working!",
    timestamp: new Date().toISOString(),
  });
});

// POST /api/test — echo back the request body
router.post("/", (req, res) => {
  const body = req.body;

  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({
      status: "error",
      message: "Request body is empty. Please send some JSON data.",
    });
  }

  res.status(200).json({
    status: "success",
    message: "Data received successfully",
    received: body,
  });
});

module.exports = router;
