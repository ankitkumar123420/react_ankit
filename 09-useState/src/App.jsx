 import React, { useState } from 'react'
 
 
 const App = () => {
  const [Num, setNum] = useState(0)
  function increment(){
    setNum(Num+1)
  }
  function decrement(){
    setNum(Num-1)
  }
   function jumpByfive(){
    setNum(Num+5)
  }
   return (
     <div>
      <h1>{Num}</h1>
      <button onClick={increment}>Increase</button>
      <button onClick={decrement}>Decrease</button>
      <button onClick={jumpByfive}>Jump by 5</button>
     </div>
   )
 }
 
 export default App