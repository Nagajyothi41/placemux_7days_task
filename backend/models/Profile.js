const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    college: {
      type: String,
      required: true
    },

    degree: {
      type: String,
      required: true
    },

    skills: [
      {
        type: String
      }
    ],

    experience: {
      type: String,
      default: ""
    },

    resumeUrl: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Profile",
  profileSchema
);