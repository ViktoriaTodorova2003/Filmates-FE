//import styles from "./css/signup.module.css";

import styles from "./css/signup.module.css";
import {useState} from "react";
import {RegisterUser} from "../ApiConnections/RegisterUserApi.jsx";


const SignUp = (props) => {

    const [userDetails, setUserDetails] = useState({
        username: '',
        name: '',
        password: ''
    });

    const handleUsernameChange = (event) => {
        //setMovieDetails({title: event.target.value});
        setUserDetails({...userDetails, username: event.target.value});
    }

    const handleNameChange = (event) => {
        //setMovieDetails({title: event.target.value});
        setUserDetails({...userDetails, name: event.target.value});
    }

    const handlePasswordChange = (event) => {
        //setMovieDetails({title: event.target.value});
        setUserDetails({...userDetails, password: event.target.value});
    }

    const saveUser = async (event) => {
        event.preventDefault();
        let newUser = {
            username: userDetails.username,
            name: userDetails.name,
            password: userDetails.password
        };

        try {
            console.log("Ey whats up");
            await RegisterUser(newUser);
            console.log("Eeheeh we good");
            // eslint-disable-next-line react/prop-types
            props.onLogin(userDetails.username, userDetails.password);
        } catch (error) {
            // Handle error
            console.error('Error creating user:', error.message);
        }
    };


        return (
            <div id={styles.signupBox}>
                <div>
                    <h2>Please, input a username, name and a password</h2>
                    <form className={styles.signupForm} onSubmit={saveUser}>
                        <label className={styles.credentialLabel}>Username:</label>
                        <input className={styles.credentialSignup}
                               type="text"
                               value={userDetails.username}
                               onChange={handleUsernameChange}
                            /*placeholder="Username"*//>
                        <label className={styles.credentialLabel}>Name:</label>
                        <input className={styles.credentialSignup}
                               type="text"
                               value={userDetails.name}
                               onChange={handleNameChange}
                            /*placeholder="Username"*//>
                        <label className={styles.credentialLabel}>Password:</label>
                        <input className={styles.credentialSignup}
                               type="text"
                               value={userDetails.password}
                               onChange={handlePasswordChange}
                            /*placeholder="Password"*//>
                        <button id={styles.signupButton}
                                type="submit">Sign In
                        </button>
                    </form>
                </div>
            </div>
        )

}

export default SignUp;