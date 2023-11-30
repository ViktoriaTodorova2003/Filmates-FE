/*import { useState } from 'react'*/
/*import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'*/
import './App.css'

import InitialNavBar from "./components/InitialNavBar.jsx";
import {Route, Router, Routes} from "react-router-dom";
import HelloWorld from "./components/HelloWorld.jsx";
import SuggestionsAndSearch from "./components/SuggestionsAndSearch.jsx";
import AddMovieForm from "./components/AddMovieForm.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import AuthAPI from "./ApiConnections/AuthApi.jsx";



function App() {

    //const [claims, setClaims] = useState(TokenManager.getClaims());

   //const [loggedIn, setLoggedIn] = useState(false);

    const handleLogin = (username, password) => {
        //window.alert(username, password);
        AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            //.then(claims => setClaims(claims))
            //.then(getStudentDetails)
            .catch(error => console.error(error));
    }

    return (
        <Router>
            <div>
                <header>
                    <InitialNavBar />
                </header>
                <Routes>
                    <Route path="/helloworld" element={<HelloWorld />} />
                    <Route path="/allmovies" element={<SuggestionsAndSearch />} />
                    <Route path="/addmovie" element={<AddMovieForm />} />
                    <Route path="/login" element={<Login onLogin={handleLogin}/>} />
                    <Route path="/signup" element={<SignUp />} />
                </Routes>
            </div>
        </Router>
    )
}

export default App
