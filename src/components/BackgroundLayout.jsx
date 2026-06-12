export default function BackgroundLayout({children}){
    return(<div className="relative w-screen h-screen overflow-hidden">

  <img 
  src="./bg.gif" 
  alt="Background"
  className="absolute inset-0 w-full h-full object-cover z-0"/>
  
  <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
  <div className="relative z-20 flex flex-col items-center justify-center h-full text-slate-100">
  {children}  
  </div>

</div>)
}