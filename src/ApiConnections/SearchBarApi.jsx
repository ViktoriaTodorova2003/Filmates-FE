import axios from "axios";
import TokenManager from "./TokenManager.jsx";

const baseURL = "http://localhost:8090/movie";

export async function getAllMovies({searchInput}){
    //const fullURL = baseURL + "/search?input=" +searchInput;
    const fullURL = `${baseURL}/search?input=${searchInput}`;

    const response = await axios.get(fullURL, {headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }});
    return response.data; // Return the data from within the try block



}

/*       axios.get(fullURL)
        .then(response=> {
            return response.data;
        })
        .catch( () => {throw Error("Something went wrong!")});
        //return data;*/

/*.then((response) => {
    console.log(response.data);
    return Promise.resolve(response.data);
}).catch(() => {
return Promise.reject("No movies found");
});*/
//console.log(data);