/*import { useState } from 'react'*/
/*import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'*/
import './App.css'
//import NavigationBar from "./components/NavigationBar.jsx";
import SuggestionsAndSearch from "./components/SuggestionsAndSearch.jsx";
import styles from "./components/css/navigationBar.module.css";
import './components/css/navigationBar.module.css';
import logoImage from '../public/logoAndNameCropped.png';
import HelloWorld from "./components/HelloWorld.jsx";
import {BrowserRouter as Router, Route, Link, Routes} from "react-router-dom";
//import AddMovie from "./components/AddMovie.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
//import TokenManager from "./ApiConnections/TokenManager.jsx";
import AuthAPI from "./ApiConnections/AuthApi.jsx";
import {useState} from "react";


function App() {

    //const [claims, setClaims] = useState(TokenManager.getClaims());

    const handleLogin = (username, password) => {
        //window.alert(username, password);
        AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            //.then(claims => setClaims(claims))
            //.then(getStudentDetails)
            .catch(error => console.error(error));
    }

   //const [loggedIn, setLoggedIn] = useState(false);


    return (
        <div>
           {/* <NavigationBar/>*/}
            <Router>
                <header className={styles.navbar}>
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
                </header>

                <Routes>
                    <Route path="/helloworld" element={<HelloWorld />} />
                    <Route path="/allmovies" element={<SuggestionsAndSearch />} />
                    <Route path="/addmovie" element={<AddMovieForm />} />
                    <Route path="/login" element={<Login onLogin={handleLogin}/>} />
                    <Route path="/signup" element={<SignUp />} />
                </Routes>

            </Router>

            {/*<SuggestionsAndSearch/>*/}
        </div>
    )
}

export default App
