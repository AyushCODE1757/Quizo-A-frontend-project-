import { useState, useCallback, useMemo } from "react";
import QUESTIONS from '../questions.js';
import QuestionTimer from "./QuestionTimer.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
    const [userAnswers, setUserAnswers] = useState([]);
    
    const activeQuestionIndex = userAnswers.length;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;
   
    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
        setUserAnswers(prevUserAnswers => [...prevUserAnswers, selectedAnswer]);
    }, []);

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnswer(null);
    }, [handleSelectAnswer]);

 
    if (quizIsComplete) {
        return <Summary />;
    }

 
    const shuffledAnswers = useMemo(() => {
        const answers = [...QUESTIONS[activeQuestionIndex].answers];
        answers.sort(() => Math.random() - 0.5);
        return answers;
    }, [activeQuestionIndex]);

    return (
        <div className="w-full max-w-xl p-8 rounded-xl border-2 border-white shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            <QuestionTimer 
                timeout={10000} 
                onTimeOut={handleSkipAnswer} 
                key={activeQuestionIndex}
            />
            
            <h2 className="text-zinc-100 text-2xl font-semibold mb-6">
                {QUESTIONS[activeQuestionIndex].text}
            </h2>
            
            <ul className="flex flex-col gap-4">
                {shuffledAnswers.map(answer => (
                    <li key={answer}>
                        <button 
                            className="w-full p-4 text-left rounded-lg border border-white/80 bg-white/5 text-zinc-200 font-semibold transition-all duration-200 hover:shadow-[0_0_10px_rgba(255,255,255,0.5)] hover:bg-white hover:text-black" 
                            onClick={() => handleSelectAnswer(answer)}
                        >
                            {answer}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}