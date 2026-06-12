import { useState, useCallback, useMemo } from "react";
import QUESTIONS from '../questions.js';
import QuestionTimer from "./QuestionTimer.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
    const [answerState, setAnswerState] = useState(''); 
    const [userAnswers, setUserAnswers] = useState([]);

    const activeQuestionIndex = answerState === '' ? userAnswers.length : userAnswers.length - 1;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;
   
    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedAnswer) {
        setAnswerState('answered');
        setUserAnswers(prevUserAnswers => [...prevUserAnswers, selectedAnswer]);

        setTimeout(() => {
            if (selectedAnswer === QUESTIONS[userAnswers.length].answers[0]) {
                setAnswerState('correct');
            } else {
                setAnswerState('wrong');
            }
            
            
            setTimeout(() => {
                setAnswerState('');
            }, 1000);
        }, 1000);
    }, [userAnswers.length]); 

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnswer(null);
    }, [handleSelectAnswer]);

    if (quizIsComplete) {
        return <Summary userAnswers={userAnswers} />;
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
                onTimeOut={answerState === '' ? handleSkipAnswer : null} 
                key={activeQuestionIndex}
            />
            
            <h2 className="text-zinc-100 text-2xl font-semibold mb-6">
                {QUESTIONS[activeQuestionIndex].text}
            </h2>
            
            <ul className="flex flex-col gap-4">
                {shuffledAnswers.map(answer => {
                    const isSelected = userAnswers[userAnswers.length - 1] === answer;
                    
                    let buttonStyles = "border-white/80 text-zinc-200 hover:shadow-[0_0_10px_rgba(255,255,255,0.5)] hover:bg-white hover:text-black";
                    
                    if (answerState === 'answered' && isSelected) {
                        buttonStyles = "border-yellow-400 text-yellow-400 bg-yellow-400/5 shadow-[0_0_15px_rgba(250,204,21,0.4)]";
                    } else if (answerState === 'correct' && isSelected) {
                        buttonStyles = "border-green-400 text-green-400 bg-green-400/5 shadow-[0_0_20px_rgba(74,222,128,0.6)] animate-pulse";
                    } else if (answerState === 'wrong' && isSelected) {
                        buttonStyles = "border-red-500 text-red-500 bg-red-500/5 shadow-[0_0_20px_rgba(239,68,68,0.6)]";
                    }

                    return (
                        <li key={answer}>
                            <button 
                                disabled={answerState !== ''} 
                                className={`w-full p-4 text-left rounded-lg border font-semibold transition-all duration-200 ${buttonStyles}`} 
                                onClick={() => handleSelectAnswer(answer)}
                            >
                                {answer}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}