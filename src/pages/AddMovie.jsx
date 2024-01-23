import styles from "../components/css/AddMovie.module.css";
import PropTypes from "prop-types";
import { useEffect, useState } from 'react';
import { CreateMovie } from "../ApiConnections/CreateMovieApi.jsx";
import { Client } from "@stomp/stompjs";
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

let allActors = [];
let allHashtags = [];

const AddMovie = (props) => {
    const [stompClient, setStompClient] = useState(null);
    const [movieDetails, setMovieDetails] = useState({
        title: '',
        genre: '',
        actors: [],
        hashtags: []
    });

    useEffect(() => {
        const setupStompClient = () => {
            const client = new Client({
                brokerURL: 'ws://localhost:8090/ws',
                reconnectDelay: 5000,
                heartbeatIncoming: 4000,
                heartbeatOutgoing: 4000
            });

            client.onConnect = () => {
                alert("Connection established");
            };

            client.activate();
            setStompClient(client);
        };

        setupStompClient();

        return () => {
            if (stompClient) {
                stompClient.deactivate();
            }
        };
    }, []); // Empty dependency array ensures that this effect runs only once on component mount

    const handleTitleChange = (event) => {
        setMovieDetails({ ...movieDetails, title: event.target.value });
    };

    const handleGenreChange = (event) => {
        setMovieDetails({ ...movieDetails, genre: event.target.value });
    }

    const handleActorSubmit = (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            let newActors = props.actors;
            allActors.push(event.target.value);
            let element = document.getElementById("actorName");
            props.setActors([...newActors, element.value]);
            setMovieDetails({ ...movieDetails, actors: allActors });
            element.value = "";
        }
    }

    const handleHashtagSubmit = (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            let newHashtags = props.hashtags;
            allHashtags.push(event.target.value);
            let element = document.getElementById("hashtag");
            props.setHashtags([...newHashtags, element.value]);
            setMovieDetails({ ...movieDetails, hashtags: allHashtags });
            element.value = "";
        }
    }

    const sendNotification = () => {
        if (stompClient) {
            const payload = { 'id': uuidv4(), 'from': "Announcement!", 'text': `A new movie has been released! Check out ${movieDetails.title}` };
            stompClient.publish({ 'destination': '/topic/publicmessages', body: JSON.stringify(payload) });
        } else {
            console.error('Stomp client is not available.');
        }
    };

    const saveMovie = async (event) => {
        event.preventDefault();
        if (event.key !== "Enter") {
            let actr = [];
            movieDetails.actors.forEach((movieName) => {
                actr.push({ name: movieName })
            });

            let hshtgs = [];
            movieDetails.hashtags.forEach((movieName) => {
                hshtgs.push({ name: movieName })
            });

            let newMovie = {
                title: movieDetails.title,
                genre: movieDetails.genre,
                actors: actr,
                hashtags: hshtgs
            };

            try {
                await CreateMovie(newMovie);
                await sendNotification();
                toast.success('Movie added successfully!');
            } catch (error) {
                console.error('Error creating movie:', error.message);
            }
        }
    }

    return (
        <div>
        <form className={styles.addMovieForm} onSubmit={saveMovie}>
            <input className={styles.formfield} type="text"
                   placeholder="Movie title"
                   value={movieDetails.title}
                   onChange={handleTitleChange}
            />

            <select id={styles.dropdown} className={styles.formfield}
                    value={movieDetails.genre}
                    onChange={handleGenreChange}>
                <option value="default" hidden>Genre</option>
                <option value="ACTION">Action</option>
                <option value="DRAMA">Drama</option>
                <option value="ADVENTURE">Adventure</option>
            </select>

            {props.actors.map( (t) => (
                <input
                        key={t}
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
                    //onClick={saveMovie}
            >Add Movie</button>

        </form>
            <ToastContainer />
            {/* eslint-disable-next-line react/prop-types */}
           {/* <SendMessagePlaceholder username={props.username} onMessageSend={props.sendMessage} />*/}
        </div>
    )
}

AddMovie.propTypes = {
    actors: PropTypes.array.isRequired,
    setActors: PropTypes.func.isRequired,
    hashtags: PropTypes.array.isRequired,
    setHashtags: PropTypes.func.isRequired
}

export default AddMovie;