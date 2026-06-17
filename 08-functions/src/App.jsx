 import React from 'react'
  const App = () => {
   const wheelScrolliing=function(elem){
  if(elem>0){
    console.log("seedha ghuma",elem)
  }
  else{
    console.log( "ulta ghuma",elem)
  }
  }
   return (
     <div onWheel={(elem)=>{
       wheelScrolliing(elem.deltaY)
     }}> 
       <div className='Page1'>ankit</div>
       <div className='Page2'>amar</div>
       <div className='Page3'>anjali</div>
     </div>
   )
 }
 
 export default App