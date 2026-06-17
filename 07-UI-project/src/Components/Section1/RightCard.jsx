import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  console.log(props.img)
  return (
    <div className='h-full shrink-0 w-75
     relative  bg-cover bg-center rounded-3xl overflow-hidden' 
      style={{backgroundImage:`url(${props.img}) `}}> 
    <RightCardContent  id={props.id} color={props.color} intro = {props.intro} tag ={props.tag}/>
    </div>
  )
}

export default RightCard