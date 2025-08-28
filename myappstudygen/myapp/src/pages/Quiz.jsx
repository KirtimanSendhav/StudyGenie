import React, { useState } from "react";

const Quiz = () => {
  // Sample Questions
  const questions = [
    {
      question: "Which language is used for React?",
      options: ["Python", "JavaScript", "C++", "Java"],
      answer: "JavaScript",
    },
    {
      question: "What does CSS stand for?",
      options: [
        "Cascading Style Sheets",
        "Computer Style System",
        "Creative Styling Source",
        "Colorful Style Script",
      ],
      answer: "Cascading Style Sheets",
    },




    {       
  question: "Which data structure uses FIFO (First In First Out)?",       
  options: [         
    "Stack",         
    "Queue",         
    "Tree",         
    "Graph",       
  ],       
  answer: "Queue",     
},

{       
  question: "Which programming language is primarily used for Android app development?",       
  options: [         
    "Swift",         
    "Kotlin",         
    "Python",         
    "Ruby",       
  ],       
  answer: "Kotlin",     
},

{       
  question: "What does SQL stand for?",       
  options: [         
    "Structured Query Language",         
    "Simple Query List",         
    "Systematic Question Log",         
    "Sequential Query Language",       
  ],       
  answer: "Structured Query Language",     
},

{       
  question: "Which of the following is NOT an operating system?",       
  options: [         
    "Linux",         
    "Windows",         
    "Oracle",         
    "MacOS",       
  ],       
  answer: "Oracle",     
},

{       
  question: "Which symbol is used for comments in Python?",       
  options: [         
    "//",         
    "#",         
    "/* */",         
    "<!-- -->",       
  ],       
  answer: "#",     
},

{       
  question: "Which of the following is a NoSQL database?",       
  options: [         
    "MySQL",         
    "PostgreSQL",         
    "MongoDB",         
    "SQLite",       
  ],       
  answer: "MongoDB",     
},

{       
  question: "In computer networks, what does LAN stand for?",       
  options: [         
    "Large Area Network",         
    "Local Area Network",         
    "Linked Access Node",         
    "Logical Application Network",       
  ],       
  answer: "Local Area Network",     
},

{       
  question: "Which of these is an example of an object-oriented programming language?",       
  options: [         
    "C",         
    "Assembly",         
    "Java",         
    "HTML",       
  ],       
  answer: "Java",     
},

{       
  question: "Which protocol is used to send emails?",       
  options: [         
    "HTTP",         
    "SMTP",         
    "FTP",         
    "SNMP",       
  ],       
  answer: "SMTP",     
},

{       
  question: "What does API stand for in software development?",       
  options: [         
    "Application Program Interface",         
    "Advanced Programming Input",         
    "Automated Processing Integration",         
    "Applied Protocol Interaction",       
  ],       
  answer: "Application Program Interface",     
},



    {
      question: "Which company developed React?",
      options: ["Google", "Microsoft", "Facebook (Meta)", "Amazon"],
      answer: "Facebook (Meta)",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
        setSelected("");
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelected("");
    setShowResult(false);
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-6">📝 Quiz Time</h1>

      {!showResult ? (
        <div className="bg-white shadow-lg p-6 rounded-lg max-w-xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">
            {questions[currentQuestion].question}
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className={`p-3 rounded-lg border text-lg ${
                  selected === option
                    ? option === questions[currentQuestion].answer
                      ? "bg-green-500 text-white"
                      : "bg-red-500 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
                disabled={!!selected}
              >
                {option}
              </button>
            ))}
          </div>

          <p className="mt-4 text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      ) : (
        <div className="bg-gray-100 shadow-lg p-6 rounded-lg max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">🎉 Quiz Completed!</h2>
          <p className="text-lg mb-4">
            Your Score: {score} / {questions.length}
          </p>
          <button
            onClick={restartQuiz}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
