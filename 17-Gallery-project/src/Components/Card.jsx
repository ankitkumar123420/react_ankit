import React from 'react'

const Card = (props) => {
  return (
    <div> 
         <a href={props.elem.url} target='_blank'>
          <div className='h-65 w-85 rounded-2xl overflow-hidden bg-white'>
            <img className='h-full w-full  object-cover  ' src={props.elem.download_url} alt="" />
          </div>
          <h1 className='text-xl'>{props.elem.author}</h1>
        </a>
    </div>
  )
}

export default Card