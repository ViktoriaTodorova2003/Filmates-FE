import axios from "axios";

const baseURL = "http://localhost:8080/movie";

export async function CreateMovie(movie) {
    return axios.post(baseURL, movie);
}