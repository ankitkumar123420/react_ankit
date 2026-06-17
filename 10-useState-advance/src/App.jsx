 
import React, { useState } from 'react'

const App = () => {
  const [Num, setNum] = useState( 10)
  const change = () => {
    setNum(preev=>(preev+1))
    
    //  setNum(prev=>({...prev,age:24,user:"Amar"}))

    // const newNum = {...Num}
    // newNum.user = "Amar"
    // newNum.age = 22
    // setNum(newNum)
   }
  return (
    <div>
      <h1>{Num}</h1>
      <button onClick={change}>click</button>
    </div>
  )
}

export default App