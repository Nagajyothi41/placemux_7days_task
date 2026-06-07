import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Assessment.css";

function Assessment() {

  const navigate = useNavigate();

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      id: 1,
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Transfer Machine Language",
        "Home Tool Markup Language",
        "Hyper Tool Markup Language"
      ],
      correct: 0
    },
    {
      id: 2,
      question: "Which company developed React?",
      options: [
        "Google",
        "Facebook",
        "Microsoft",
        "Amazon"
      ],
      correct: 1
    },
    {
      id: 3,
      question: "What is Node.js?",
      options: [
        "Database",
        "Backend Runtime",
        "Frontend Framework",
        "Operating System"
      ],
      correct: 1
    }
  ];

  useEffect(() => {

    navigator.mediaDevices
      .getUserMedia({
        video: true,
        audio: true
      })
      .then((stream) => {

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

      })
      .catch((err) => {
        console.log(err);
      });

    return () => {

      if (streamRef.current) {

        streamRef.current
          .getTracks()
          .forEach((track) => {
            track.stop();
          });

      }

    };

  }, []);

  const selectAnswer = (index) => {

    setAnswers({
      ...answers,
      [current]: index
    });

  };

  const submitExam = () => {

    let score = 0;

    questions.forEach((q, index) => {

      if (answers[index] === q.correct) {
        score++;
      }

    });

    const percentage =
      ((score / questions.length) * 100)
      .toFixed(2);

    let performance = "";

    if (percentage >= 80) {
      performance = "🏆 Excellent";
    }
    else if (percentage >= 60) {
      performance = "🥈 Good";
    }
    else {
      performance = "📚 Need Practice";
    }

    localStorage.setItem(
      "score",
      score
    );

    localStorage.setItem(
      "total",
      questions.length
    );

    localStorage.setItem(
      "percentage",
      percentage
    );

    localStorage.setItem(
      "performance",
      performance
    );

    if (streamRef.current) {

      streamRef.current
        .getTracks()
        .forEach((track) => {
          track.stop();
        });

    }

    navigate("/result");

  };

  return (

    <div className="assessment-container">

      <div className="assessment-card">

        <h1>🎯 Online Assessment</h1>

        <p className="subtitle">
          Camera & Microphone Monitoring Enabled
        </p>

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="camera"
        />

        <div className="progress">
          Question {current + 1} of {questions.length}
        </div>

        <div className="question-box">

          <h2>
            {questions[current].question}
          </h2>

          {
            questions[current].options.map(
              (option, index) => (

                <button
                  key={index}
                  className={
                    answers[current] === index
                      ? "option-btn active"
                      : "option-btn"
                  }
                  onClick={() =>
                    selectAnswer(index)
                  }
                >
                  {option}
                </button>

              )
            )
          }

        </div>

        <div className="btn-group">

          <button
            className="nav-btn"
            onClick={() =>
              setCurrent(current - 1)
            }
            disabled={current === 0}
          >
            ⬅ Previous
          </button>

          {
            current < questions.length - 1
              ? (
                <button
                  className="nav-btn"
                  onClick={() =>
                    setCurrent(current + 1)
                  }
                >
                  Next ➡
                </button>
              )
              : (
                <button
                  className="submit-btn"
                  onClick={submitExam}
                >
                  ✅ Submit Exam
                </button>
              )
          }

        </div>

      </div>

    </div>

  );

}

export default Assessment;