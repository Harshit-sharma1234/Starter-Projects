import react from "react";
import { useState, useEffect } from "react";
import questions from "./questions";

export function QuizApp() {
  const [selectedans, setSelectedans] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeleft, setTimeleft] = useState(10);
  const [currentindex, setCurrentindex] = useState(0);

  function handleAnswer(answer: string) {
    setSelectedans(answer);
    if (answer === questions[currentindex].answer) {
      setScore(score + 1);
    }
    if (currentindex === questions.length - 1) {
      setShowResult(true);
    }
    setTimeout(() => {
      setCurrentindex(currentindex + 1);
      setSelectedans(null);
      setTimeleft(10);
    }, 1500);
  }
  function handleretart() {
    setScore(0);
    setShowResult(false);
    setTimeleft(10);
    setCurrentindex(0);
    setSelectedans(null);
  }
  return (){
    <div>
      <h1>quiz app</h1>
      <p>score:{score}</p>
      <p>timeleft:{timeleft}</p>
      <p>currentindex:{currentindex}</p>
      <h2>{questions[currentindex].question}</h2>
      {question[currentindex].options.map(option => (
        <button onClick={() => handleAnswer(option)}>{option}</button>
      ))}
      {showResult && (
        <div>
          <p>your score is {score}</p>
          <button onClick={handleretart}>restart</button>
        </div>
      )}

    </div>
  }






}



