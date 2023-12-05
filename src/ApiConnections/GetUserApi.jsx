import axios from "axios";
import TokenManager from "./TokenManager.jsx";

const baseURL = "http://localhost:8080/user";



export const getUserApi = () => {


    const userId = TokenManager.getUserId();
    const userIdURL = userId ? `${baseURL}/${userId}` : baseURL;
    return axios.get(userIdURL, {headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }})
        .then (response => response.data)
        .catch(error => {
            console.error("Error:", error);
        });
}