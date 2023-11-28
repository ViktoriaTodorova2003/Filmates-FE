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


function App() {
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
                        <Link to="/addmovie" className={styles.buttons}>Sign Out</Link>
                        <Link to="/login" className={styles.buttons}>Log In</Link>
                    </div>
                </header>

                <Routes>
                    <Route path="/helloworld" element={<HelloWorld />} />
                    <Route path="/allmovies" element={<SuggestionsAndSearch />} />
                    <Route path="/addmovie" element={<AddMovieForm />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<SignUp />} />
                </Routes>

            </Router>

            {/*<SuggestionsAndSearch/>*/}
        </div>
    )
}

export default App
