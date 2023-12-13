import axios from "axios";
import TokenManager from "./TokenManager.jsx";

const baseURL = "http://localhost:8080/movie";

export async function CreateMovie(movie) {
    return axios.post(baseURL, movie, {headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }})
}