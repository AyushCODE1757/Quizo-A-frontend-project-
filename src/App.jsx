import  BackgroundLayout  from "./components/BackgroundLayout";
import Header from "./components/Header.jsx";
import Quiz from "./components/Quiz.jsx";
function App() {
  return (
  <div className="flex flex-col  items-center min-h-screen w-screen bg-gradient-to-br from-zinc-900 to-black">
  <Header/>
  <Quiz/>
  </div>)
}
export default App;