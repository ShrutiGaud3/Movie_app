import React from 'react'
import { useDispatch } from 'react-redux';
import { getAllMovies } from '../features/movie/movieSlice';

const GenreSelect = () => {

     const dispatch = useDispatch();

  // on genre change
  const handleGenreSelection = (genre) => {
    dispatch(getAllMovies({genre : genre}))
  };
  return (
     <div className="flex w-auto px-2 cursor-pointer  text-white bg-gray-900 overflow-hidden rounded-lg">
      <select
        onChange={(e) => handleGenreSelection(e.target.value)}
        className="cursor-pointer w-full text-white p-2  outline-none bg-gray-900 "
      >
        <option value="Action">Action</option>
        <option value="Comedy">Comedy</option>
        <option value="Drama">Drama</option>
        <option value="Horror">Horror</option>
        <option value="Thriller">Thriller</option>
      </select>
    </div>
  )
}

export default GenreSelect