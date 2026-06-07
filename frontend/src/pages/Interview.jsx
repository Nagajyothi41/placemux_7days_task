import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Interview.css";

function Interview() {

  const navigate = useNavigate();

  const questions = [

    "Tell me about yourself",

    "What is React?",

    "What is Node.js?",

    "Why should we hire you?",

    "What are your strengths?"

  ];

  const [current, setCurrent] = useState(0);

  const [answers, setAnswers] = useState({});

  const handleAnswer = (e) => {

    setAnswers({

      ...answers,

      [current]: e.target.value

    });

  };

  const nextQuestion = () => {

    if (current < questions.length - 1) {

      setCurrent(current + 1);

    }

  };

  const submitInterview = () => {

    localStorage.setItem(
      "interviewAnswers",
      JSON.stringify(answers)
    );

    alert("Interview Completed");

    navigate("/dashboard");

  };

  return (

    <div className="interview-container">

      <div className="interview-card">

        <h1>🎤 Mock Interview</h1>

        <div className="question-count">
          Question {current + 1} of {questions.length}
        </div>

        <h2>
          {questions[current]}
        </h2>

        <textarea
          rows="6"
          placeholder="Type your answer here..."
          value={answers[current] || ""}
          onChange={handleAnswer}
        />

        {
          current < questions.length - 1
          ?
          (
            <button
              onClick={nextQuestion}
            >
              Next Question
            </button>
          )
          :
          (
            <button
              onClick={submitInterview}
            >
              Submit Interview
            </button>
          )
        }

      </div>

    </div>

  );

}

export default Interview;