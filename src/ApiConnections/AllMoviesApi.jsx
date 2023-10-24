import axios from "axios";

const baseURL = "http://localhost:8080/movie";

export const getAllMovies = () => {
    return axios.get(baseURL)
        .then (response => response.data)
        .catch(error => {
            console.error("Error:", error);
        });
}