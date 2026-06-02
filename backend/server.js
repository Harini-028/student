const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");   // ✅ ADD THIS

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));  // ✅ ADD THIS

// ✅ ROUTES
app.use("/auth", require("./routes/authRoutes"));
app.use("/students", require("./routes/studentRoutes"));
app.use("/subjects", require("./routes/subjectRoutes"));

// ✅ VERY IMPORTANT (SERVE UPLOADS FOLDER)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ DB CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ✅ SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});