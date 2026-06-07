const Question = require("../models/Question");
const Score = require("../models/Score");


// GET QUESTIONS API

const getQuestions = async (
  req,
  res
) => {
  try {

    const questions =
      await Question.find();

    res.json(questions);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// SUBMIT ASSESSMENT API

const submitAssessment =
async (req, res) => {

  try {

    const {
      userId,
      totalQuestions,
      correctAnswers,
    } = req.body;

    const score =
      (correctAnswers /
        totalQuestions) *
      100;

    const result =
      await Score.create({
        userId,
        totalQuestions,
        correctAnswers,
        score,
      });

    res.json(result);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  getQuestions,
  submitAssessment,
};