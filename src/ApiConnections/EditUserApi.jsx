import axios from "axios";
import TokenManager from "./TokenManager.jsx";

const baseURL = "http://localhost:8080/user";

export async function editUser(name) {
    const userId = TokenManager.getUserId();
    console.log('user id is: ', userId)
    const userIdURL = userId ? `${baseURL}/${userId}` : baseURL;
    console.log("request url is: ", userIdURL);
    console.log("user token is: ", TokenManager.getAccessToken());
    //return axios.put(userIdURL, name, userId);
    return axios.put(userIdURL, { name }, {headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }})
}