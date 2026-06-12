import { useEffect, useState } from "react"

export default function QuestionTimer({timeout, onTimeOut}) {
    const [remainingTime, setRemainingTime] = useState(timeout);
    useEffect(() => {
        console.log("setting timeout")
        const timer = setTimeout(onTimeOut, timeout);
        return () => {
            clearTimeout(timer);
        }
    }, [timeout, onTimeOut]);
    useEffect(() => {
        console.log("setting interval")
        const interval = setInterval(() => {
            setRemainingTime(prevRemainingTime => prevRemainingTime - 100)
        }, 100);
        return () => {
            clearInterval(interval);
        }
    }, []);
    return (
    <progress 
        value={remainingTime} 
        max={timeout} 
        className="w-full h-1 block rounded-full mb-6 shadow-[0_0_10px_rgba(255,255,255,0.4)] transition-all appearance-none bg-zinc-950 [&::-webkit-progress-bar]:bg-zinc-950 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-value]:bg-white [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:bg-white [&::-moz-progress-bar]:rounded-full"
    />
);
}