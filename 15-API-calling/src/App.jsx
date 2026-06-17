 import axios from 'axios'
 import { useState } from 'react'

const App = () => {
  
     /*const onClick = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
     const data =  await response.json()
     console.log(data)
    }
    */
  const [Data, setData] = useState([])
  const onClick = async  ()=>{
    const  response = await axios.get('https://picsum.photos/v2/list')
    console.log(response.data)
    setData(response.data)

  }


  return (
    <div>
      <button onClick={onClick}>Get Data</button>
      {Data.map(function(elem,idx){
        return <h3>hello{idx}</h3>
      })}
    </div>
  )
}

export default App