const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const profileRoutes =
require("./routes/profileRoutes");
const resultRoutes =
require("./routes/resultRoutes");

const jobRoutes =
require("./routes/jobRoutes");
const adminRoutes =
require("./routes/adminRoutes");


dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);

app.get("/", (req, res) => {
  res.send("PlaceMux API Running");
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});
app.use(
"/api/profile",
require("./routes/profileRoutes")
);
app.use(
  "/api/assessment",
  require("./routes/assessmentRoutes")
);
app.use(
  "/api/profile",
  profileRoutes
);
app.use(
"/api/results",
resultRoutes
);

app.use(
"/api/jobs",
jobRoutes
);
app.use(
"/api/admin",
adminRoutes
);
