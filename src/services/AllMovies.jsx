//import axios from "axios";
import { useState, useEffect } from "react";
import styles from "../components/css/AllMovies.module.css";
import {getAllMovies} from "../ApiConnections/AllMoviesApi.jsx";

//const baseURL = "http://localhost:8080/movie";

const SearchMoviesResult = () => {
    const allMovies = {
        allMovieResponses: []
    }
    const [movies, setMovies] = useState(allMovies);

    useEffect(() => {
       getAllMovies()
           .then((response) => {
           setMovies(response)
           /*.catch((error) => {
                   console.error("Error fetching movies:", error);
               });*/
       })
    }, []);

    return (
        <div>
            {
                movies["allMovieResponses"].map((movie) => (
                <div key={movie.id}>
                    {/*<p className={styles.movies}>{movie.title} (genre: {movie.genre}; actors: {movie.actors.join(', ')})</p>*/}
                    <p className={styles.movies}>{movie.title} (genre: {movie.genre}; actors: {movie.actors.map((actor) => actor.name).join(', ')})</p>
                </div>
            ))}
        </div>
    );
}

export default SearchMoviesResult;

/*axios.get(baseURL)
           .then((response) => {
               setMovies(response.data);
           })
           .catch((error) => {
               console.error("Error fetching movies:", error);
           });*/