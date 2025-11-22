import { useState } from "react"


function App() {
  const [color,setColor]=useState("orange");

  return (
   <>
   <div className="w-full h-screen duration-200"
   style={{backgroundColor:color}}>
  <div className="fixed flex flex-wrap bottom-1/12 left-1/2 -translate-x-1/2">
    <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl ">
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg gap-3"
      style={{backgroundColor:"red"}}
      onClick={()=>{setColor("red")}}
      >Red</button>
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg size-fit"
      style={{backgroundColor:"green"}}
      onClick={()=>{setColor("green")}}
      >Green</button>
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg size-fit"
      style={{backgroundColor:"blue"}}
      onClick={()=>{setColor("blue")}}
      >Blue</button>
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg size-fit"
      style={{backgroundColor:"yellow"}}
      onClick={()=>{setColor("yellow")}}
      >Yellow</button>
      <button className="outline-none px-4 py-1 rounded-full text-black shadow-lg size-fit"
      style={{backgroundColor:"white"}}
      onClick={()=>{setColor("white")}}
      >White</button>
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg size-fit"
      style={{backgroundColor:"black"}}
      onClick={()=>{setColor("black")}}
      >Black</button>
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg size-fit"
      style={{backgroundColor:"pink"}}
      onClick={()=>{setColor("Pink")}}
      >Pink</button>
      <button className="outline-none px-4 py-1 rounded-full text-white shadow-lg size-fit"
      style={{backgroundColor:"purple"}}
      onClick={()=>{setColor("purple")}}
      >Purple</button>
    </div>
  </div>
   
   </div>
   </>
  )
}

export default App
