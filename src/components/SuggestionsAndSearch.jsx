import styles from "./css/searchForMovies.module.css";
import Results from "../services/Results.jsx";
import AllMovies from "../services/AllMovies.jsx";
import { useState } from "react";
import {FaSearch} from "react-icons/fa";

const SuggestionsAndSearch = () => {

    const [searchInput, setSearchInput] = useState("");

    const handleInputChange = (event) => {
        setSearchInput(event.target.value); // Update searchInput state as the user types
    };

    return(
        <div>
            <div className={styles.allmovies}>
                <h2>Movie Suggestions</h2>
                <AllMovies/>
            </div>
            <div className={styles.searchbargrid}>
                <FaSearch id="searchicon"/>
                <input id={styles.searchbar} type="text"
                       placeholder="Type to search..."
                       value={searchInput}
                       onChange={handleInputChange}/>
                {/*<button id={styles.searchbutton} >Search</button>*/}
            </div>
            <div className={styles.results}>
                <Results searchInput={searchInput.toString()}/>
            </div>

        </div>
    )
}
export default SuggestionsAndSearch;