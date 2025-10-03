import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMovies } from '../features/movie/movieSlice'

const MovieCard = () => {

const {movies , isLoading , isError} = useSelector((state) => state.movie)
 const dispatch = useDispatch()


useEffect(()=>{
    dispatch(getAllMovies({}))
},[dispatch])

 if (isError) {
    return (
      <h1 className="text-center text-red-400 font-semibold uppercase">
        Something Went Wrong...
      </h1>
    );
  }

  if (isLoading) {
    return (
      <h1 className="text-center text-gray-400 font-semibold uppercase">
      Loading...
      </h1>
    );
  }

  return (
  <div className='p-8 bg-gray-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  gap-2 '>
     {
        movies.map((movie)=> (
               <div key={movie.id} className='border border-gray-300 p-4 bg-gray-800 rounded-lg '>
      
        <div className='h-auto '>
            <img src={movie.primaryImage?.url} alt="" className='h-full w-full object-cover rounded' />
        </div>
        <h1 className='text-2xl text-white mt-2'>{movie.originalTitle}</h1>
       <p className='text-sm text-white' >Title: {movie.primaryTitle}</p>
       <p className='text-sm text-white'>Year: {movie.startYear}</p>
        
       <p className=' text-white'>Plot: {movie.plot}</p>


    </div>
        ))
     }

    
  </div>
  )
}

export default MovieCard


