
function App() {
  return (<div className="relative w-screen h-screen overflow-hidden">

  <img 
  src="./bg.gif" 
  alt="Background"
  className="absolute inset-0 w-full h-full object-cover z-0"/>
  
  <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
  <div className="relative z-20 flex flex-col items-center justify-center h-full text-slate-100">
    <h1 className="text-5xl font-extrabold mb-6">Welcome to the Quiz</h1>
    <button className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-amber-500 font-semibold transition-colors duration-200">Start Game</button>
  </div>

</div>)
}
export default App;