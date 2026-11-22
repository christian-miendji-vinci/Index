import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./pages/Layout"
import { movies as initialMovies } from "./data/movies";
import { useState } from "react";
import type { Movie } from "./models/movieModels";
import AcceuilPage from "./pages/AcceuilPage";
import Page404 from "./pages/Page404";
import MaList from "./pages/MaListePage";
import AllMoviesPage from "./pages/AllMoviesPage";



const App=  () => {
  const [movies , setMovies] = useState<Movie[]>(initialMovies) ;
  const [moviesDeMaList , setMoviesDeMaList] = useState<Movie[]>([]) ;
  //const navigate = useNavigate() ;

  const deleteMovie = (id : number) => {
    setMovies(
      movies.filter((film) => film.id !== id)
    )
  } ;

  const addMovieOnMyList = (id : number) => {
    const oneFilm = movies.find((film) => film.id === id) ;
    if(oneFilm === undefined) return ;

    setMoviesDeMaList(prev => 
      prev.includes(oneFilm) ? prev : [...prev , oneFilm]
    ) ;

   // navigate("my-list") ;

  }
  const addMovieSurUnfilmDeLaListe = (id : number) => {
    const aMovie = moviesDeMaList.find((film) => film.id === id) ;
    
    if(aMovie === undefined) return ;

    setMoviesDeMaList([...moviesDeMaList]) ;
  }
  
  const deleteMovieOnMyList = (id : number) => {
    setMoviesDeMaList(
      moviesDeMaList.filter((film) => film.id !== id)
    )
  } ;


  return (
    <BrowserRouter>
    
      <Routes>
         <Route path="/" element={<Layout />} >
             <Route index element={<AcceuilPage texte="Bienvenue Dans notre cinéma !!!" movies={movies} />}/>
             <Route path="my-list" element={<MaList moviesList={moviesDeMaList} onAdd={addMovieSurUnfilmDeLaListe} onDelete={deleteMovieOnMyList}/>}/>
             <Route path="movies" element={<AllMoviesPage movies={movies} onAdd={addMovieOnMyList} onDelete={deleteMovie}/>}  />
             <Route path="*" element={<Page404 />}/>
         </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App ;