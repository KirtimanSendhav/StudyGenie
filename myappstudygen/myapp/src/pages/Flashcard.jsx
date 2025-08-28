// import React, { useState } from "react";

// const Flashcards = () => {
//   const [cards, setCards] = useState([]);
//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [showAnswer, setShowAnswer] = useState(false);

//   const addCard = () => {
//     if (question.trim() && answer.trim()) {
//       setCards([...cards, { question, answer }]);
//       setQuestion("");
//       setAnswer("");
//     }
//   };

//   const nextCard = () => {
//     if (cards.length > 0) {
//       setCurrentIndex((prev) => (prev + 1) % cards.length);
//       setShowAnswer(false);
//     }
//   };

//   const prevCard = () => {
//     if (cards.length > 0) {
//       setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
//       setShowAnswer(false);
//     }
//   };

//   return (
//     <div className="p-6">
//       <h1 className="text-3xl font-bold mb-6">📚 Flashcards</h1>

//       {/* Add Flashcard Form */}
//       <div className="mb-6 bg-gray-100 p-4 rounded-lg shadow">
//         <h2 className="text-xl font-semibold mb-2">Add a New Flashcard</h2>
//         <input
//           type="text"
//           placeholder="Enter question"
//           value={question}
//           onChange={(e) => setQuestion(e.target.value)}
//           className="border p-2 rounded w-full mb-2"
//         />
//         <input
//           type="text"
//           placeholder="Enter answer"
//           value={answer}
//           onChange={(e) => setAnswer(e.target.value)}
//           className="border p-2 rounded w-full mb-2"
//         />
//         <button
//           onClick={addCard}
//           className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//         >
//           Add Flashcard
//         </button>
//       </div>

//       {/* Show Flashcards */}
//       {cards.length > 0 ? (
//         <div className="text-center">
//           <div
//             className="border rounded-lg shadow-lg p-8 mb-4 cursor-pointer bg-white hover:shadow-xl transition"
//             onClick={() => setShowAnswer(!showAnswer)}
//           >
//             <h2 className="text-2xl font-bold">
//               {showAnswer ? cards[currentIndex].answer : cards[currentIndex].question}
//             </h2>
//             <p className="text-gray-500 mt-2">(Click to flip)</p>
//           </div>

//           <div className="flex justify-center gap-4">
//             <button
//               onClick={prevCard}
//               className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
//             >
//               Previous
//             </button>
//             <button
//               onClick={nextCard}
//               className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
//             >
//               Next
//             </button>
//           </div>
//           <p className="mt-4 text-gray-600">
//             Card {currentIndex + 1} of {cards.length}
//           </p>
//         </div>
//       ) : (
//         <p className="text-gray-600">No flashcards yet. Add some above 👆</p>
//       )}
//     </div>
//   );
// };

// export default Flashcards;


import React, { useState } from "react";

const Flashcards = () => {
  // Predefined flashcards
    const initialCards = [
    { 
      question: "What does OOP stand for?", 
      answer: "Object-Oriented Programming", 
      description: "OOP is a programming paradigm that organizes code into objects containing data (fields) and behavior (methods). It promotes reusability, modularity, and abstraction. Examples of OOP languages include Java, C++, and Python." 
    },
    { 
      question: "What is Big-O Notation?", 
      answer: "Algorithm Complexity Representation", 
      description: "Big-O notation describes the worst-case efficiency of an algorithm in terms of input size. It helps compare algorithms regardless of hardware. For example, O(n) means linear growth, O(log n) means logarithmic growth, and O(1) means constant time." 
    },
    { 
      question: "What is a Database Index?", 
      answer: "A lookup structure that improves query speed", 
      description: "Indexes act like a table of contents for a database. Instead of scanning the entire table, the database engine uses the index to quickly locate data. However, indexes take extra storage and can slow down write operations." 
    },
    { 
      question: "What does HTTP stand for?", 
      answer: "HyperText Transfer Protocol", 
      description: "HTTP is the foundation of web communication. It defines how clients (browsers) and servers exchange requests and responses. It uses methods like GET, POST, PUT, and DELETE. Modern secure communication uses HTTPS (HTTP + SSL/TLS)." 
    },
    { 
      question: "What is Recursion?", 
      answer: "A function that calls itself", 
      description: "Recursion is used to solve problems that can be broken into smaller subproblems of the same type. Classic examples include factorial calculation, Fibonacci sequence, and tree traversals. Care must be taken to define a base case to prevent infinite loops." 
    },
    { 
      question: "What is Git?", 
      answer: "A distributed version control system", 
      description: "Git allows multiple developers to collaborate on projects by tracking code changes. It supports branching, merging, and reverting. Popular platforms like GitHub, GitLab, and Bitbucket use Git for managing open-source and enterprise projects." 
    },
    { 
      question: "What is a REST API?", 
      answer: "An API following REST principles", 
      description: "REST (Representational State Transfer) is an architectural style for APIs. It uses HTTP methods to perform operations: GET (read), POST (create), PUT (update), DELETE (remove). REST APIs are stateless and commonly return data in JSON format." 
    },
    { 
      question: "What is a Compiler?", 
      answer: "A program that converts source code to machine code", 
      description: "A compiler translates high-level programming languages (like C++ or Java) into machine code that the CPU can execute. It performs lexical analysis, parsing, optimization, and code generation to create efficient executables." 
    },
    { 
      question: "What is a Stack?", 
      answer: "A LIFO (Last In First Out) data structure", 
      description: "A stack allows insertion and deletion only at the top. It follows the principle of 'last in, first out'. Common operations include push (insert), pop (remove), and peek (view top). Applications include expression evaluation and function call management." 
    },
    { 
      question: "What is Cloud Computing?", 
      answer: "Delivery of services over the internet", 
      description: "Cloud computing provides on-demand access to computing resources like servers, storage, databases, networking, and software. It eliminates the need for owning hardware. Examples include AWS, Microsoft Azure, and Google Cloud." 
    },
  ];

  const [cards, setCards] = useState(initialCards);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  // Add new flashcard
  const addCard = () => {
    if (question.trim() && answer.trim()) {
      setCards([...cards, { question, answer }]);
      setQuestion("");
      setAnswer("");
    }
  };

  // Go to next card
  const nextCard = () => {
    if (cards.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
      setShowAnswer(false);
    }
  };

  // Go to previous card
  const prevCard = () => {
    if (cards.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
      setShowAnswer(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📚 Flashcards</h1>

      {/* Add Flashcard Form */}
      <div className="mb-6 bg-gray-100 p-4 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-2">Add a New Flashcard</h2>
        <input
          type="text"
          placeholder="Enter question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          placeholder="Enter answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="border p-2 rounded w-full mb-2"
        />
        <button
          onClick={addCard}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Flashcard
        </button>
      </div>

      {/* Show Flashcards */}
      {cards.length > 0 ? (
        <div className="text-center">
          <div
            className="border rounded-lg shadow-lg p-8 mb-4 cursor-pointer bg-white hover:shadow-xl transition"
            onClick={() => setShowAnswer(!showAnswer)}
          >
            <h3 className="text-2xl ">
              {showAnswer ? cards[currentIndex].description : cards[currentIndex].question}
            </h3>
            <p className="text-gray-500 mt-2">(Click to flip)</p>
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={prevCard}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Previous
            </button>
            <button
              onClick={nextCard}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Next
            </button>
          </div>
          <p className="mt-4 text-gray-600">
            Card {currentIndex + 1} of {cards.length}
          </p>
        </div>
      ) : (
        <p className="text-gray-600">No flashcards yet. Add some above 👆</p>
      )}
    </div>
  );
};

export default Flashcards;
