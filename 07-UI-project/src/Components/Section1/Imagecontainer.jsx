import React from 'react'
import RightCard from './RightCard'
const Imagecontainer = (props) => {
   return (
    <div  id='animate' className=' h-full overflow-x-auto  no-scrollbar rounded-4xl   flex-nowrap flex gap-5 w-2/3 p-1 '> 
    {props.users.map(function(elem,idx){
     return <RightCard key ={idx}  id={idx} color={elem.color} img = {elem.img} intro = {elem.intro} tag ={elem.tag} />
    })}
      </div>
  )
}

export default Imagecontainer