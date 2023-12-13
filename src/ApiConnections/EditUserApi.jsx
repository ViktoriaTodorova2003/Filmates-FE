import axios from "axios";
import TokenManager from "./TokenManager.jsx";

const baseURL = "http://localhost:8080/user";

export async function editUser(name) {
    const userId = TokenManager.getUserId();
    const userIdURL = userId ? `${baseURL}/${userId}` : baseURL;
    //return axios.put(userIdURL, name, userId);
    return axios.put(userIdURL, { name });
}