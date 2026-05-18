export interface Question {
  id: number;
  question: string;
  options: string[];
  answer: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyper Tabular Markup Language",
      "None of these"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    id: 2,
    question: "Which of the following is the correct name of React.js?",
    options: [
      "React",
      "React.js",
      "ReactJS",
      "All of the above"
    ],
    answer: "All of the above"
  },
  {
    id: 3,
    question: "What is the primary use of Tailwind CSS?",
    options: [
      "To add interactivity to a web page",
      "To style web pages rapidly without leaving your HTML",
      "To manage application state",
      "To fetch data from a server"
    ],
    answer: "To style web pages rapidly without leaving your HTML"
  },
  {
    id: 4,
    question: "In React, what is used to pass data to a component from outside?",
    options: [
      "setState",
      "render with arguments",
      "props",
      "PropTypes"
    ],
    answer: "props"
  },
  {
    id: 5,
    question: "Which keyword is used to declare a constant in modern JavaScript?",
    options: [
      "var",
      "let",
      "constant",
      "const"
    ],
    answer: "const"
  },
  {
    id: 6,
    question: "What is the virtual DOM in React?",
    options: [
      "A direct copy of the actual DOM",
      "A lightweight JavaScript representation of the actual DOM",
      "A browser-specific API for rendering",
      "A third-party library for state management"
    ],
    answer: "A lightweight JavaScript representation of the actual DOM"
  },
  {
    id: 7,
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets",
      "Creative Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    id: 8,
    question: "Which hook is used to manage side effects in React?",
    options: [
      "useState",
      "useContext",
      "useEffect",
      "useReducer"
    ],
    answer: "useEffect"
  },
  {
    id: 9,
    question: "How do you write a comment in JavaScript?",
    options: [
      "<!-- This is a comment -->",
      "/* This is a comment */",
      "// This is a comment",
      "Both /* */ and // are correct"
    ],
    answer: "Both /* */ and // are correct"
  },
  {
    id: 10,
    question: "Which of these is NOT a JavaScript framework/library?",
    options: [
      "Vue",
      "Angular",
      "Django",
      "React"
    ],
    answer: "Django"
  }
];

export default questions;
