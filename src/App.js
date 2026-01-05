import React, { useEffect, useState } from "react";
import "./App.css";

/* ---------- QUESTION BANK ---------- */
const questionBank = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language",
    ],
    answer: 0,
  },
  {
    question: "Which hook is used for state in React?",
    options: ["useRef", "useEffect", "useState", "useContext"],
    answer: 2,
  },
  {
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "C", "JavaScript"],
    answer: 3,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Style Sheets",
      "Colorful Style Sheets",
    ],
    answer: 0,
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    answer: 1,
  },
  {
    question: "What is JSX?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JSON XML",
      "JavaScript Extra",
    ],
    answer: 0,
  },
  {
    question: "Which operator is used to spread arrays in JavaScript?",
    options: ["...", "*", "=>", "??"],
    answer: 0,
  },
  {
    question: "Which hook runs side effects in React?",
    options: ["useState", "useEffect", "useMemo", "useRef"],
    answer: 1,
  },
  {
    question: "Which method renders React to the DOM?",
    options: ["render()", "ReactDOM.createRoot()", "mount()", "append()"],
    answer: 1,
  },
  {
    question: "Which is NOT a JavaScript data type?",
    options: ["String", "Boolean", "Float", "Undefined"],
    answer: 2,
  },
  {
    question: "Which keyword declares a variable in JavaScript?",
    options: ["var", "int", "define", "static"],
    answer: 0,
  },
];

/* ---------- HELPERS ---------- */
const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

const TOTAL_QUESTIONS = 10;

const getRandomQuestions = () => {
  if (questionBank.length <= TOTAL_QUESTIONS) {
    return shuffleArray(questionBank);
  }
  return shuffleArray(questionBank).slice(0, TOTAL_QUESTIONS);
};

const quotes = [
  "You got this! 💪",
  "Keep going, you're doing great! 🌟",
  "Every attempt makes you better 🚀",
  "Believe in yourself ✨",
  "You can do it! 🔥",
];

/* ---------- APP ---------- */
function App() {
  const [quizQuestions, setQuizQuestions] = useState(getRandomQuestions());
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (showResult) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          handleAnswer(null);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [current, showResult]);

  const handleAnswer = (selectedIndex) => {
    const correctIndex = quizQuestions[current].answer;

    setAnswers((prev) => [
      ...prev,
      {
        question: quizQuestions[current].question,
        selected:
          selectedIndex !== null
            ? quizQuestions[current].options[selectedIndex]
            : "No answer",
        correct: quizQuestions[current].options[correctIndex],
        isCorrect: selectedIndex === correctIndex,
      },
    ]);

    if (selectedIndex === correctIndex) {
      setScore((prev) => prev + 1);
    }

    nextQuestion();
  };

  const nextQuestion = () => {
    if (current + 1 < quizQuestions.length) {
      setCurrent((prev) => prev + 1);
      setTimeLeft(10);
    } else {
      setShowResult(true);
    }
  };

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="app">
      <h1>Quiz App</h1>

      {showResult ? (
        <div className="result">
          <h2>Quiz Completed 🎉</h2>
          <div className="score">
            {score} / {quizQuestions.length}
          </div>
          <p style={{ color: "#16a34a", fontWeight: "500" }}>{randomQuote}</p>

          <hr style={{ margin: "20px 0" }} />

          {answers.map((item, index) => (
            <div key={index} style={{ marginBottom: "14px" }}>
              <p style={{ fontWeight: "500" }}>
                {index + 1}. {item.question}
              </p>
              <p
                style={{
                  color: item.isCorrect ? "#16a34a" : "#dc2626",
                  fontSize: "14px",
                }}
              >
                Your answer: {item.selected}
              </p>
              {!item.isCorrect && (
                <p style={{ fontSize: "14px", color: "#2563eb" }}>
                  Correct answer: {item.correct}
                </p>
              )}
            </div>
          ))}

          <button
            className="restart-btn"
            onClick={() => {
              setQuizQuestions(getRandomQuestions());
              setCurrent(0);
              setScore(0);
              setTimeLeft(10);
              setAnswers([]);
              setShowResult(false);
            }}
          >
            Restart Quiz
          </button>
        </div>
      ) : (
        <div className="quiz">
          <div className="progress">
            Question {current + 1} of {quizQuestions.length}
          </div>
          <h2>{quizQuestions[current].question}</h2>
          <div className="timer">Time left: {timeLeft}s</div>

          {quizQuestions[current].options.map((option, index) => (
            <button key={index} onClick={() => handleAnswer(index)}>
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
