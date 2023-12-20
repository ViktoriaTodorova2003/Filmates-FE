import axios from "axios";

const baseURL = "http://localhost:8080/user";

export async function RegisterUser(user) {
    console.log(user.username);
    return axios.post(baseURL, user)
}