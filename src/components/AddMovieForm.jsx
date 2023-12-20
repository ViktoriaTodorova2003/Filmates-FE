import AddMovie from "../pages/AddMovie.jsx";
import {useState} from "react";

// eslint-disable-next-line react/prop-types
const AddMovieForm = ( ) => {
    const [actors, setActors] = useState([]);
    const [hashtags, setHashtags] = useState ([])

    return (
        <AddMovie actors = {actors} setActors = {setActors} hashtags = {hashtags} setHashtags = {setHashtags}  />
    )
}
export default AddMovieForm;