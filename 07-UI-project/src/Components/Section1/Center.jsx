import React from 'react'
import LeftText from './LeftText'
import Imagecontainer from './Imagecontainer'

const Center = (props) => {
  return (
    <div className='px-10 py-6 flex items-center gap-20 h-[90vh] '>
        
        <LeftText/>
        <Imagecontainer users ={props.users}/>
    
    </div>
  )
}

export default Center