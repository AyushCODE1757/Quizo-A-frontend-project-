export default function Header() {
    // Just a clean flex row stretching across the top, with an optional dark subtle bottom border
    return (
        <header className="flex items-center gap-4 px-6 py-2 w-full border-b border-zinc-900 mb-8">
            <img src="./logo.png" className="w-10 h-10 object-contain"/>
            
            <div className="flex flex-col">
                <h1 className="text-xl font-black tracking-wider text-white">ReactQuiz</h1>
                <p className="text-xs font-light text-zinc-400">test your Skills</p>
            </div>
        </header>
    );
}