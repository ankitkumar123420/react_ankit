import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import Card from './Components/Card'
const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)


  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=8`)

    setUserData(response.data)
  }
  useEffect(function () {
    getData()
  }, [index])



  let printUserData = (
    <div className='w-full h-[70vh] flex justify-center items-center'>
      <h1 className='text-3xl font-bold text-gray-400'>
        Loading...
      </h1>
    </div>
  )
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }
  return (
    <div className='h-screen  overflow-auto  bg-black '>

      <h1 className="font-serif w-full text-center text-6xl font-extrabold bg-[linear-gradient(to_right,#f59e0b_75%,#4b5563_75%)] bg-clip-text text-transparent">
        GALLERY
      </h1>
      <div className='text-white justify-center  h-[82%] mt-1 flex flex-wrap gap-5  '>
        {printUserData}
      </div>
      <div className='flex justify-center p-3 items-center gap-6 '>
        <button style={{ opacity: index == 1 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}
          className={`bg-amber-400 px-10 py-2 rounded font-semibold text-black
    ${index === 1 ? 'cursor-not-allowed' : 'active:scale-95 cursor-pointer'}
  `}>Prev</button>
        <h4 className='text-white'>Page {index}</h4>
        <button onClick={() => {
          setIndex(index + 1)
          setUserData([])

        }}
          className='bg-amber-400 cursor-pointer active:scale-92 font-semibold text-black px-10 py-2 rounded '>Next</button>
      </div>
    </div>
  )
}

export default App