import {useEffect, useState} from "react";
import {getPopularActors} from "../ApiConnections/PopularActorsApi.jsx";
import styles from "./css/popular.module.css";
import {getPopularMovies} from "../ApiConnections/PopularMoviesApi.jsx";

const Popular = () => {
    const [popularActors, setPopularActors] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);

    useEffect(() => {
        getPopularActors()
            .then((response) => {
                setPopularActors(response.allPopularActorsResponse);
            })
            .catch((error) => {
                console.error("Error fetching actors:", error);
            });
    }, []);

    useEffect(() => {
        getPopularMovies()
            .then((response) => {
                setPopularMovies(response.allMovieResponses);
            })
            .catch((error) => {
                console.error("Error fetching movies:", error);
            });
    }, []);

    return (
        <div className={styles.fullWrapper}>
            <h2>Most popular actors:</h2>
            <div className={styles.popularActorsWrapper}>
                {popularActors.map((actor) => (
                    <div className={styles.actorsBox}
                        key={actor.id}>
                        <p>{actor.name}</p>
                    </div>
                ))}
            </div>
            <br/>
            <h2>Most popular movies:</h2>
            <div className={styles.popularMoviesWrapper}>
                {popularMovies.map((movie) => (
                    <div className={styles.moviesBox}
                         key={movie.id}>
                        <p>{movie.title} (genre: {movie.genre}; actors: {movie.actors.map((actor) => actor.name).join(', ')})</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Popular;