import axios from "axios";
import TokenManager from "./TokenManager.jsx";

const baseURL = "http://localhost:8080/movie/popular";

export const getPopularMovies = () => {
    return axios.get(baseURL, {headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }})
        .then (response => response.data)
        .catch(error => {
            console.error("Error:", error);
        });
}