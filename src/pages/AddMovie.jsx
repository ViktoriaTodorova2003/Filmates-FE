import styles from "../components/css/AddMovie.module.css";
import PropTypes from "prop-types";
import {useEffect, useState} from 'react';
import {CreateMovie} from "../ApiConnections/CreateMovieApi.jsx";
import {Client} from "@stomp/stompjs";
import { v4 as uuidv4 } from 'uuid';
//import SendMessagePlaceholder from "../components/SendMessagePlaceholder.jsx";

let allActors = [];
let allHashtags = [];

const AddMovie = ( props ) => {
    const [stompClient, setStompClient] = useState();

    const [movieDetails, setMovieDetails] = useState({
        title: '',
        genre: '',
        actors: [],
        hashtags: []
    });
    const[notificationText, setNotificationText] = useState('')

    const handleTitleChange = (event) => {
        //setMovieDetails({title: event.target.value});
        const newTitle = event.target.value;
        setMovieDetails({ ...movieDetails, title: event.target.value });
        setNotificationText(`New movie has been released: ${newTitle}`);
    }

    const handleGenreChange = (event) => {
        //setMovieDetails({title: event.target.value});
        setMovieDetails({ ...movieDetails, genre: event.target.value });
    }

    const handleActorSubmit = (event) => {
        //let newActors = props.actors;
        //let a = null;
        if (event.key === 'Enter') {
            event.preventDefault();
            let newActors = props.actors;
            allActors.push(event.target.value);
            let element = document.getElementById("actorName");
            props.setActors([...newActors, element.value]);
            setMovieDetails({ ...movieDetails, actors: allActors });
            //props.setActors([...props.actors, element.value]);
            element.value = "";

        }
    }

    const handleHashtagSubmit = (event) => {
        //let newHashtags = props.hashtags;
        if(event.key === "Enter") {
            event.preventDefault();
            let newHashtags = props.hashtags;
            allHashtags.push(event.target.value);
            let element = document.getElementById("hashtag");
            props.setHashtags([...newHashtags, element.value]);
            setMovieDetails({ ...movieDetails, hashtags: allHashtags });
            //props.setHashtags([...props.hashtags, element.value]);
            element.value = "";

        }
    }

    const sendNotification = () => {
        if (!stompClient) {
            // Initialize Stomp client only if not already initialized
            const client = new Client({
                brokerURL: 'ws://localhost:8080/ws',
                reconnectDelay: 5000,
                heartbeatIncoming: 4000,
                heartbeatOutgoing: 4000
            });

            client.onConnect = () => {
                alert("Connection established");
            };

            client.activate();
            setStompClient(client);
        }

        // Send notification
        const payload = { 'id': uuidv4(), 'from': "Announcement!", 'text': `A new movie has been released! Check out ${movieDetails.title}` };
        stompClient.publish({ 'destination': '/topic/publicmessages', body: JSON.stringify(payload) });
    };

    const saveMovie = async (event) => {
        event.preventDefault();
        if(event.key !== "Enter") {
            let actr = [];
            movieDetails.actors.forEach((movieName) => {
                actr.push({name: movieName})
            })

            let hshtgs = [];
            movieDetails.hashtags.forEach((movieName) => {
                hshtgs.push({name: movieName})
            })

            let newMovie = {
                title: movieDetails.title,
                genre: movieDetails.genre,
                actors: actr,
                hashtags: hshtgs
            };
            console.log('movie: ' + JSON.stringify(newMovie));

            //CreateMovie(newMovie);
            try {
                const response = await CreateMovie(newMovie);
                // eslint-disable-next-line react/prop-types
                sendNotification();
                /*const newMessage = {
                    message: `A new Movie has been released. Check out ${movieDetails.title}`
                };
                // eslint-disable-next-line react/prop-types
                props.sendNotification(newMessage);*/
                // Handle successful response if needed
                console.log('Movie created:', response.data);
            } catch (error) {
                // Handle error
                console.error('Error creating movie:', error.message);
            }
        }
    }

    /*useEffect(() => {
        return () => {
            if (stompClient) {
                stompClient.deactivate();
            }
        };
    }, [stompClient]);*/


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