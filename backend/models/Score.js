const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema(
{
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  totalQuestions: {
    type: Number,
    required: true,
    default: 0
  },

  correctAnswers: {
    type: Number,
    required: true,
    default: 0
  },

  score: {
    type: Number,
    required: true,
    default: 0
  },

  percentage: {
    type: Number,
    default: 0
  },

  performance: {
    type: String,
    default: "Need Practice"
  }

},
{
  timestamps: true
}
);

module.exports =
mongoose.model(
  "Score",
  scoreSchema
);