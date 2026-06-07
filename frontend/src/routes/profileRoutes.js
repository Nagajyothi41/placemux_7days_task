const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log(req.body);

    res.status(200).json({
      success: true,
      message: "Profile Saved Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;