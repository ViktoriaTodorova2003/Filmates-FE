import {BrowserRouter as Router, Link, Route, Routes} from "react-router-dom";
//import styles from "./css/navigationBar.module.css";
import logoImage from "../../public/logoAndNameCropped.png";
/*import HelloWorld from "./HelloWorld.jsx";
import SuggestionsAndSearch from "./SuggestionsAndSearch.jsx";
import AddMovieForm from "./AddMovieForm.jsx";
import Login from "../pages/Login.jsx";
import SignUp from "../pages/SignUp.jsx";
import AuthAPI from "../ApiConnections/AuthApi.jsx";*/
import styles from "./css/navigationBar.module.css";

const InitialNavBar = () => {



    return (
        <div className={styles.navbar}>
                <div className={styles.navbarbuttons}>
                    <img id={styles.logo} src={logoImage} alt="Logo" />
                    <div></div>
                    <Link to="/helloworld" className={styles.buttons}>Home</Link>
                    <Link to="/allmovies" className={styles.buttons}>My List</Link>
                    <p className={styles.buttons}>Friends</p>
                    <p className={styles.buttons}>Settings</p>
                    <Link to="/addmovie" className={styles.buttons}>Add Movie</Link>
                    <Link to="/login" className={styles.buttons}>Log In</Link>
                </div>
        </div>
    );
}

export default InitialNavBar;
