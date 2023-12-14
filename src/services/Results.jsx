import styles from "../components/css/searchForMovies.module.css";
import PropTypes from "prop-types";
//import axios from "axios";
import { useState, useEffect } from "react";

//const baseURL = "http://localhost:8080/movie/search?input=";
import {getAllMovies} from "../ApiConnections/SearchBarApi.jsx";


const Results = ({ searchInput }) => {

    const [movies, setMovies] = useState([]);

    useEffect(() => {
        if (searchInput !== "") {
            console.log("Your search is: ", searchInput)
            getAllMovies({ searchInput })
                .then((data) => {
                    if (data && data.allMovieResponses.length > 0) {
                        setMovies(data);
                    } else {
                        console.error("No movies found.");
                    }
                })
                /*.catch((error) => {
                    console.error("Error fetching movies:", error);
                });*/
        } else {
            setMovies([]);
        }
    }, [searchInput]);

    return (
        <div>
            {movies.allMovieResponses?.map((movie) => (
                <div key={movie.id}>
                    <p className={styles.resulttitles}>{movie.title}</p>
                </div>
            ))}
        </div>
    );
}

Results.propTypes = {
    searchInput: PropTypes.string.isRequired,
};
export default Results;


/* useEffect(() => {
        if (searchInput !== "") {
            getAllMovies({searchInput})
                .then((response) => {
                    if (response && response.data) { // Check if response and response.data are defined
                        setMovies(response.data);
                    } else {
                        console.error("Error fetching movies: Response data is undefined");
                    }
                })
                .catch((error) => {
                    console.error("Error fetching movies:", error);
                });
        } else {
            setMovies([]);
        }

    }, [searchInput]);*/

/*            axios.get(fullURL)
                .then((response) => {
                    setMovies(response.data);
                })
                .catch((error) => {
                    console.error("Error fetching movies:", error);
                });*/