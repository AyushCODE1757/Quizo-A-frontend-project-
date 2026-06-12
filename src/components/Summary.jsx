import QUESTIONS from "../questions.js"
export default function Summary({userAnswers}){
    // 1. Isolate the arrays cleanly
    const skippedAnswers = userAnswers.filter(answer => answer === null);
    const correctAnswers = userAnswers.filter((answer, index) => answer === QUESTIONS[index].answers[0]);
    
    // Explicitly filter for incorrect answers instead of relying on math subtraction
    const incorrectAnswers = userAnswers.filter((answer, index) => answer !== null && answer !== QUESTIONS[index].answers[0]);

    // 2. Safely calculate percentages with short-circuit 0 fallbacks
    const totalAnswersCount = userAnswers.length || 1; // Prevents division by 0
    
    const skippedAnswersShare = Math.round((skippedAnswers.length / totalAnswersCount) * 100) || 0;
    const correctAnswersShare = Math.round((correctAnswers.length / totalAnswersCount) * 100) || 0;
    const incorrectAnswersShare = Math.round((incorrectAnswers.length / totalAnswersCount) * 100) || 0;
    return<div className="w-full max-w-xl p-8 rounded-xl border-2 border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] text-center flex flex-col items-center justify-center">
        <img src="./trophy.png" className="w-48 h-48 object-contain" alt="trophy-icon"/>
        <h2 className="text-3xl font-black tracking-widest text-white uppercase mb-6">Quiz Completed!</h2>
        <div className="flex gap-4 mb-8 w-full justify-center">
            <div className="flex-1 max-w-32.5 p-3 rounded-lg border border-sky-500/30 bg-sky-500/5 shadow-[0_0_10px_rgba(56,189,248,0.1)]">
                <span className="block text-3xl font-black text-sky-400 tracking-tight">{skippedAnswersShare}%</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">skipped</span>
            </div>
            <div className="flex-1 max-w-32.5 p-3 rounded-lg border border-green-500/30 bg-green-500/5 shadow-[0_0_10px_rgba(74,222,128,0.1)]">
                <span className="block text-3xl font-black text-green-400 tracking-tight">{correctAnswersShare}%</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Correct</span>
            </div>
            <div className="flex-1 max-w-32.5 p-3 rounded-lg border border-red-500/30 bg-red-500/5 shadow-[0_0_10px_rgba(239,68,68,0.1)]">
                <span className="block text-3xl font-black text-red-400 tracking-tight">{incorrectAnswersShare}%</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Wrong</span>
            </div>
        </div>
        <hr className="w-full border-zinc-800 mb-8"/>
        <ol className="w-full flex flex-col gap-6 max-h-75 overflow-y-auto pr-2 scrollbar-thin scrollbar-thum-zinc-800">
            {userAnswers.map((answer, index) => {
                const isSkipped = answer === null;
                const isCorrect = !isSkipped && answer === QUESTIONS[index].answers[0];
                let statusClasses ="text-red-400 drop-shadow-[0_0_6px_rgba(239,68,68,0.5)]"; 
                if(isSkipped){
                    statusClasses = "text-sky-400 drop-shadow-[0_0_6px_rgba(56,189,248,0.5)]";
                } else if(isCorrect){
                    statusClasses = "text-green-400 drop-shadow-[0_0_6px_rgba(74,222,128,0.5)]";
                }
                return(
                <li key={index} className="flex flex-col items-center bg-white/5 border border-zinc-900 rounded-lg p-4 text-center">
                    <div className="w-6 h-6 flex items-center justify-center text-xs font-black bg-zinc-800 text-zinc-300 rounded-full mb-2">{index + 1}</div>
                    <p className="text-zinc-300 text-sm font-medium max-w-md mb-2 leading-relaxed">
                                {QUESTIONS[index].text}
                    </p>
                    <p className={`text-base font-black tracking-wide uppercase ${statusClasses}`}>
                                {answer ?? 'Skipped'}
                    </p>
                </li>
                )
            })}
            
        </ol>
    </div>
}