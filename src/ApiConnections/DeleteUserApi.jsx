    import axios from "axios";
    import TokenManager from "./TokenManager.jsx";

    const baseURL = "http://localhost:8090/user";

    export const DeleteUserApi = (userId) => {
        const deleteURL = `${baseURL}/${userId}`; // Append the userId to the URL

        const accessToken = TokenManager.getAccessToken();
        console.log("Access Token:", accessToken);
        console.log("URL: ", deleteURL);

        return axios.delete(deleteURL, {
            headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }
        })
            //.then(response => response.data)
            .then(response => {
                console.log("Response Data:", response.data);
                return response.data;
            })
            .catch(error => {
                console.error("Error:", error);
                throw error; // Re-throw the error to propagate it further if needed
            });
    };