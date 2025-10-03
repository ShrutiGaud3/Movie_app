import React, { useEffect, useState } from 'react'
import Movie from '../assets/movie.jpg'
import MovieCard from './MovieCard'
import { useDispatch, useSelector } from 'react-redux'
import { findMovies } from '../features/movie/movieSlice'


const Home = () => {
 
  

  const dispatch = useDispatch()

  const [search , setSearch] =  useState('')

  

 const handleSearch = (e)=>{
    e.preventDefault()
    dispatch(findMovies(search))
    setSearch('')
 
  
 }
 

      


  return (
    <div className='min-h-screen bg-gray-900'>
     <div className=" w-full h-100 bg-cover   bg-center" style={{backgroundImage :`url(${Movie})`}}>
       <div className='p-8 flex flex-col items-center justify-center'>
        <h1 className="text-white md:text-4xl text-3xl font-bold  pt-20">
       Streaming  Movies App
      </h1>
      <form  onSubmit={handleSearch} className='md:w-[600px] flex  flex-col md:flex-row w-full items-center gap-2 mt-5'>
        <input type="text" 
         value={search}
          onChange={(e)=>setSearch(e.target.value)}
        className='flex-1 border border-gray-300 rounded-lg px-4 py-2  w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 text-white ' placeholder='Search Movies'/>
         <button
        
            type="submit"
            className="px-6 py-2 w-full md:w-auto bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Search
          </button>

      </form>
       </div>
    </div>

    <MovieCard/>
    </div>
  )
}

export default Home