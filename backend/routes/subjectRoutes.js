const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const Subject = require("../models/Subject");

// 📁 STORAGE CONFIG
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");   // uploads folder inside backend
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// 📄 FILE FILTER (only PDF & PPT)
const fileFilter = (req, file, cb) => {
  const allowed = /pdf|ppt|pptx/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());

  if (ext) {
    cb(null, true);
  } else {
    cb(new Error("Only PDF/PPT allowed"));
  }
};

const upload = multer({ storage, fileFilter });


// ✅ GET ALL SUBJECTS
router.get("/", async (req, res) => {
  const data = await Subject.find();
  res.json(data);
});


// ✅ ADD SUBJECT WITH FILE
router.post("/", upload.single("subjectFile"), async (req, res) => {
  try {
    const { subjectName, subjectCode } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File required" });
    }

    const subject = new Subject({
      subjectName,
      subjectCode,
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`
    });

    await subject.save();
    res.json(subject);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ✅ DELETE SUBJECT
router.delete("/:id", async (req, res) => {
  await Subject.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;