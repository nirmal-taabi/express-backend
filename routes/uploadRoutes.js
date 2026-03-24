const express = require("express");
const router = express.Router();
const multer = require("multer");

// Use memory storage — no files saved to disk
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
  fileFilter: (req, file, cb) => {
    // Accept any file type for this demo
    cb(null, true);
  },
});

// POST /api/upload — test file upload (stored in memory only)
router.post("/", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: "error",
        message: 'No file uploaded. Use form-data with key "file".',
      });
    }

    res.status(200).json({
      status: "success",
      message: "File received successfully (memory only — not saved to disk)",
      file: {
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
        sizeKB: (req.file.size / 1024).toFixed(2),
      },
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
});

module.exports = router;
