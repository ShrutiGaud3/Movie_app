import React from 'react'
import GenreSelect from './GenreSelect'

const Navbar = () => {
  return (
    <div className='bg-gray-900 h-12 flex items-center justify-between px-10'>
        <h1 className='font-bold text-xl text-white'>Movie-App</h1>
        
                  <GenreSelect/>
       
    </div>
  )
}

export default Navbar