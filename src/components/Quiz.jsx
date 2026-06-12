import { useState } from "react"
import QUESTIONS from '../questions.js'
import Summary from "./Summary.jsx";

export default function Quiz(){
    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;
    if(quizIsComplete) {
        return<Summary/>
    }
    const shuffledAnswers = [...QUESTIONS[activeQuestionIndex].answers];
    shuffledAnswers.sort(() => Math.random() - 0.5);
    function handleSelectAnswer(selectedAnswer) {
    setUserAnswers(prevUserAnswers => {return [...prevUserAnswers, selectedAnswer]});
    }


    return (
    <div className="w-full max-w-xl p-8 rounded-xl border-2 border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]">
        <h2 className="text-zinc-100 text-2xl font-semibold mb-6">{QUESTIONS[activeQuestionIndex].text}</h2>
        <ul className="flex flex-col gap-4">{shuffledAnswers.map(
            answer => 
            <li key={answer}>
                <button className="w-full p-4 text-left rounded-lg border border-white/80 bg-white/5 hover:shadow-[0_0_10px_rgba(255,255,255,0.5)] hover:bg-white hover:text-black text-zinc-200 font-semibold" onClick={() => handleSelectAnswer(answer)}>{answer}</button>
            </li>)}</ul>
    </div>)
}