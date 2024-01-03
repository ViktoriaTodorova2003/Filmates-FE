
import './App.css'
import SuggestionsAndSearch from "./components/SuggestionsAndSearch.jsx";
import styles from "./components/css/navigationBar.module.css";
import './components/css/navigationBar.module.css';
import HelloWorld from "./components/HelloWorld.jsx";
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import AddMovieForm from "./components/AddMovieForm.jsx";
import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import TokenManager from "./ApiConnections/TokenManager.jsx";
import AuthAPI from "./ApiConnections/AuthApi.jsx";
import NavbarAdmin from "./components/NavbarAdmin.jsx";
import { useState} from "react";
import NavbarClient from "./components/NavbarClient.jsx";
import NavbarLoggedOut from "./components/NavbarLoggedOut.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import ViewUsers from "./pages/ViewUsers.jsx";
import Popular from "./pages/Popular.jsx";

/*
import { Client } from '@stomp/stompjs';
import { v4 as uuidv4 } from 'uuid';*/
/*import ChatMessagesPlaceholder from './components/ChatMessagesPlaceHolder';
import SendMessagePlaceholder from './components/SendMessagePlaceholder';*/



function App() {

    const [claims, setClaims] = useState(TokenManager.getClaims());
    //const [role, setRole] = useState(null);

    //const [stompClient, setStompClient] = useState();
    //const [username, setUsername] = useState();
    //const [messagesReceived, setMessagesReceived] = useState([]);

    /*const setupStompClient = (username) => {
        // stomp client over websockets
        const stompClient = new Client({
            brokerURL: 'ws://localhost:8080/ws',
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000
        });

        stompClient.onConnect = () => {
            // subscribe to the backend public topic
            stompClient.subscribe('/topic/publicmessages', (data) => {
                console.log(data);
                onMessageReceived(data);
            });

            // subscribe to the backend "private" topic
            stompClient.subscribe(`/user/${username}/queue/inboxmessages`, (data) => {
                onMessageReceived(data);
            });
        };

        // initiate client
        stompClient.activate();

        // maintain the client for sending and receiving
        setStompClient(stompClient);
    };

    // send the data using Stomp
    const sendNotification = (newMessage) => {
        const payload = { 'id': uuidv4(), 'to': newMessage.to, 'text': newMessage.text };
        if (payload.to) {
            stompClient.publish({ 'destination': `/user/${payload.to}/queue/inboxmessages`, body: JSON.stringify(payload) });
        } else {
            stompClient.publish({ 'destination': '/topic/publicmessages', body: JSON.stringify(payload) });
        }
    };

    // display the received data
    const onMessageReceived = (data) => {
        const message = JSON.parse(data.body);
        setMessagesReceived(messagesReceived => [...messagesReceived, message]);
    };*/

    const handleLogin = async (username, password) => {
        try {
            const claims = await AuthAPI.login(username, password);
            setClaims(claims);
            //setUsername(username);
            //await setupStompClient(username);
            window.location = "/helloworld";
        } catch (error) {
            console.error("Login failed:", error);
            alert("Login failed!");
        }
    };

    /*const handleLogin = (username, password) => {
        //window.alert(username, password);
        AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            .then(claims => setClaims(claims))
            .then(()=> window.location = "/helloworld")
            .then(() => setupStompClient(username))
            //.then(token => {token.role})
            //.then(getStudentDetails)
            .catch(error => console.error(error));

        //if (claims?.roles?.includes('STUDENT')
    }*/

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
                    <Route path="/helloworld" element={<HelloWorld/>} />
                    <Route path="/allmovies" element={<SuggestionsAndSearch />} />
                    <Route path="/addmovie" element={<AddMovieForm />} />
                    <Route path="/myprofile" element={<MyProfile />} />
                    <Route path="/viewusers" element={<ViewUsers />} />
                    <Route path="/popular" element={<Popular />} />
                    <Route path="/login" element={<Login onLogin={handleLogin}/>} />
                    <Route path="/signup" element={<SignUp onLogin={handleLogin}/>} />
                </Routes>

            </Router>

        </div>
    )
}

export default App
