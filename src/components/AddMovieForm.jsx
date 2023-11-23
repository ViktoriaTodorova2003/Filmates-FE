import AddMovie from "../pages/AddMovie.jsx";
import {useState} from "react";

const AddMovieForm = () => {
    const [actors, setActors] = useState([]);
    const [hashtags, setHashtags] = useState ([])

    return (
        <AddMovie actors = {actors} setActors = {setActors} hashtags = {hashtags} setHashtags = {setHashtags} />
    )
}
export default AddMovieForm;