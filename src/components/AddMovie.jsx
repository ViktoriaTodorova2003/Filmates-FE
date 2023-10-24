import styles from "./css/AddMovie.module.css";
import PropTypes from "prop-types";


const AddMovie = ( props ) => {

    const handleActorSubmit = (event) => {
        let newActors = props.actors;
        //let a = null;
        if (event.key === 'Enter') {
            let element = document.getElementById("actorName");
            props.setActors([...newActors, element.value]);
            element.value = "";
        }
    }

    const handleHashtagSubmit = (event) => {
        let newHashtags = props.hashtags;
        if(event.key === "Enter") {
            let element = document.getElementById("hashtag");
            props.setHashtags([...newHashtags, element.value]);
            element.value = "";
        }
    }

    return (
        <form className={styles.addMovieForm}>
            <input className={styles.formfield} type="text"
                   placeholder="Movie title"
                   /*value={newMovieTitle}*/
            />
            <select id={styles.dropdown} className={styles.formfield}>
                <option value="" disabled hidden>Genre</option>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
                <option value="option3">Option 3</option>
            </select>



            {props.actors.map( (t) => (
                <input  key={t}
                        className={styles.formfield}
                        type="text"
                        placeholder="Add actor"
                        value={t}
                />
            ))}

            <input id="actorName" onKeyDown={handleActorSubmit}
                   className={styles.formfield}
                   type="text"
                   placeholder="Add actor"
            />

            {props.hashtags.map( (t) => (
                <input  key={t}
                        className={styles.formfield}
                        type="text"
                        placeholder="Add hashtag"
                        value={t}
                />
            ))}

            <input id="hashtag" onKeyDown={handleHashtagSubmit}
                   className={styles.formfield} type="text"
                   placeholder="Add hashtag"
                /*value={newMovieTitle}*/
            />

            <button className={styles.submitbutton}
                    type="submit"
            >Add Movie</button>

        </form>
    )
}

AddMovie.propTypes = {
    actors: PropTypes.array.isRequired,
    setActors: PropTypes.func.isRequired,
    hashtags: PropTypes.array.isRequired,
    setHashtags: PropTypes.func.isRequired
}

export default AddMovie;