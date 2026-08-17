import {useState} from 'react'
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from 'react';

const App = () => {
const[search,setSearch]=useState("");
const[movies,setMovie]=useState([]);

useEffect(()=>{
  fetch('https://api.tvmaze.com/search/shows?q=batman')
  .then((response) => response.json())
.then((data ) => setMovie(data));
},[])



function searchMovie(){
  fetch(`https://api.tvmaze.com/search/shows?q=${search}`)
.then((response) => response.json())
.then((data ) => setMovie(data));

}
console.log(movies);
function e(event){
  setSearch(event.target.value);

}
const notify = () => toast("i like this movie");

  return (
    <div className='aa'>
     <h1>Movie Search</h1>

     <input
     type="text"
     placeholder='Search movie'
     onChange={e}
     />


     <button onClick={searchMovie}>Search</button><br></br><br></br>

     <div className='CC'>
      {
      movies.map((movie)=>(
        <div className="">
          <img src={movie.show.image.medium}/>

          <h2>{movie.show.name}</h2>
          <h3>{movie.show.language}</h3>
          <p>Rating:{movie.show.rating.average}</p>

        <button onClick={notify}>watch Now</button>
        <ToastContainer />

          </div>
     )) }
     </div>
    </div>
  )
}
export default App
