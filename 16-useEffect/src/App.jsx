 import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
 
 const App = () => {

  // const [num, setNum] = useState(0)
  // const [num2, setNum2] = useState(100)
  // useEffect(function(){
  //    console.log('useeffect is running........')
  // },[num])
  //  return (
  //    <div> 
  //     <h1>num {num}</h1>
  //     <h1>num2 {num2}</h1>
  //  <button 
  //  onMouseEnter={()=>{
  //   setNum(num+1)
  // }}
  // onMouseLeave={()=>{
  //    setNum2(num2+1)

  //  }}
  //  >Click</button>
  //    </div>
  //  )  
 
  function aChange(){
   console.log('A is changing')
  }
  function bChange(){ 
   console.log('B is changing')
  }

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  useEffect(function(){
    aChange()
    console.log('useeffect chal raha h ')
  },[a])
  return (
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
       <button onClick={()=>{
        setA(a+1)
      }}>change A</button>
      <button onClick={()=>{
        setB(b-1)
      }}  >change B</button>
    </div>
  )
 }
 
 export default App