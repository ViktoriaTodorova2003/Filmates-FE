import axios from "axios";

const baseURL = "http://localhost:8080/movie";

export async function getAllMovies({searchInput}){
    //const fullURL = baseURL + "/search?input=" +searchInput;
    const fullURL = `${baseURL}/search?input=${searchInput}`;

    try {
        const response = await axios.get(fullURL);
        return response.data; // Return the data from within the try block
    } catch (error) {
        throw new Error("Something went wrong!");
    }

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