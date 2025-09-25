import { useEffect, useState } from "react"

export default function App() {
  
  const [color,setColor] = useState("bg-red-600");
  const [gameOn, setGameOn] = useState(true);
  const randomTime = Math.random() * 7000;
  const [times, setTimeS] = useState(null);
  const [isLocked, setIsLocked] = useState(false);

  function clickHandle(){
    if(isLocked === true){return};

    if(color === "bg-green-600"){
      const timepass = Date.now() - times;
      if(timepass<=275){
        alert(`you are on fire bro! fast af! ⚡⚡ ${timepass}`);
      }else if(timepass <=300){
        alert(`gotta hype up bro you're close! ⚡ ${timepass}`);
      }else{
        alert(`you must be a grandma or alcoholic+sleepy+old and had a bad day! 👵🏻  ${timepass}`);
      }
      setGameOn(false);
      
    }else{
      setGameOn(false);
      alert("no");
    }
  }//ana div click lock
  //when color=green > start timer > when click happens end timer > alert ile göster
  function restartGame(){
    setColor("bg-red-600");
    setGameOn(true);
    setIsLocked(false);
    
  }


  useEffect(()=>{
    if(!gameOn){
      setIsLocked(true);
      return;
    };
    const timer = setTimeout(()=>{
      setColor("bg-green-600");
      setTimeS(Date.now());
    }, randomTime)
    return () => clearTimeout(timer);
  },[gameOn])
  
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-5">
      <h1 className="text-6xl text-yellow-300">TEST YOUR REACTION TIME!</h1>
      <p className="text-cyan-400 text-3xl">(click asap when color turns into green!)</p>
      <div onClick={clickHandle} className={`flex ${color} h-90 w-90 justify-center items-center`}>
        {!gameOn && <button onClick={restartGame} className="border-3 border-amber-500 text-4xl text-violet-600 rounded-3xl p-6">restart</button>}
      </div>
      
    </div>
  )
}

