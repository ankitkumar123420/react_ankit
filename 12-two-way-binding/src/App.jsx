import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')

  const formHandler = (e) => {
    e.preventDefault();
    console.log("Form submitted by", title )
     setTitle('')

  }
  return (
    <div>
      <form onSubmit={(e) => {
        formHandler(e)

      }}>
        <input type="text"
          placeholder='Enter your name'
          value ={title}
          onChange={(e) => {
            // console.log(e.target.value)
            setTitle(e.target.value)

          }}
        /> <br />
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App