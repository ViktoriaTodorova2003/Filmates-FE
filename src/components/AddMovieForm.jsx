import AddMovie from "../pages/AddMovie.jsx";
import {useState} from "react";

// eslint-disable-next-line react/prop-types
const AddMovieForm = ( {sendNotification} ) => {
    const [actors, setActors] = useState([]);
    const [hashtags, setHashtags] = useState ([])

    return (
        <AddMovie actors = {actors} setActors = {setActors} hashtags = {hashtags} setHashtags = {setHashtags}  sendNotification={sendNotification} />
    )
}
export default AddMovieForm;