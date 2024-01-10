import AddMovie from "../pages/AddMovie.jsx";
import {useState} from "react";

// eslint-disable-next-line react/prop-types
const AddMovieForm = (props ) => {
    const [actors, setActors] = useState([]);
    const [hashtags, setHashtags] = useState ([])

    return (
        // eslint-disable-next-line react/prop-types
        <AddMovie actors = {actors} setActors = {setActors} hashtags = {hashtags} setHashtags = {setHashtags} username={props.username} sendMessage={props.sendMessage}/>
    )
}
export default AddMovieForm;