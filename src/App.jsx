/*import { useState } from 'react'*/
/*import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'*/
import './App.css'
//import NavigationBar from "./components/NavigationBar.jsx";
import SuggestionsAndSearch from "./components/SuggestionsAndSearch.jsx";
import styles from "./components/css/navigationBar.module.css";
import './components/css/navigationBar.module.css';
//import logoImage from '../public/logoAndNameCropped.png';
import HelloWorld from "./components/HelloWorld.jsx";
import {BrowserRouter as Router, Route, Link, Routes} from "react-router-dom";
//import AddMovie from "./components/AddMovie.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import TokenManager from "./ApiConnections/TokenManager.jsx";
import AuthAPI from "./ApiConnections/AuthApi.jsx";
import NavbarAdmin from "./components/NavbarAdmin.jsx";
import { useState} from "react";
//import NavbarAllButtons from "./components/NavbarAllButtons.jsx";
import NavbarClient from "./components/NavbarClient.jsx";
import NavbarLoggedOut from "./components/NavbarLoggedOut.jsx";


function App() {

    const [claims, setClaims] = useState(TokenManager.getClaims());
    //const [role, setRole] = useState(null);

    const handleLogin = (username, password) => {
        //window.alert(username, password);
        AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            .then(claims => setClaims(claims))
            //.then(token => {token.role})
            //.then(getStudentDetails)
            .catch(error => console.error(error));

        //if (claims?.roles?.includes('STUDENT')
    }

    return (
        <div>
            <Router>
                <header className={styles.navbar}>
                    {claims !== undefined && claims?.roles?.includes('ADMIN') && <NavbarAdmin  setClaims={setClaims} />}
                    {claims !== undefined && claims?.roles?.includes('CLIENT') && <NavbarClient  setClaims={setClaims} />}
                    {claims === undefined && <NavbarLoggedOut />}
                </header>

                <Routes>
                    <Route path="/" element={<Login onLogin={handleLogin}/>} />
                    <Route path="/helloworld" element={<HelloWorld />} />
                    <Route path="/allmovies" element={<SuggestionsAndSearch />} />
                    <Route path="/addmovie" element={<AddMovieForm />} />
                    <Route path="/login" element={<Login onLogin={handleLogin}/>} />
                    <Route path="/signup" element={<SignUp />} />
                </Routes>

            </Router>

        </div>
    )
}

export default App
