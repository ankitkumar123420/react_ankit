import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute bg-black/20 h-full p-6 text-white justify-between flex flex-col w-full'>
      <h2 className='bg-white px-2 font-bold w-fit text-black rounded-full' >{props.id+1}</h2>
     <div className='flex flex-col gap-10 text-lg font-medium  h-3/7'>
       <p  className='leading-relaxed text-shadow-2xs '> {props.intro}</p>
     <div className='flex justify-between'>
       <button  style={{backgroundColor:props.color}} className='px-4 py-2 rounded-full  '> {props.tag}</button>
      <button  style={{backgroundColor:props.color}}  className='px-4 py-2 rounded-full '><i class="ri-arrow-right-line"></i></button>
      </div>
     </div>


    </div>
  )
}

export default RightCardContent