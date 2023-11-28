import styles from "./css/login.module.css";
import { useState } from 'react';

const Login = (props) => {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        props.onLogin(username, password);
    }
    return (
        <div id={styles.logInBox}>
            <div>
                <h2>Please, input your credentials</h2>
                <form className={styles.loginForm} onSubmit={handleSubmit}>
                    <label>Username:</label>
                    <input className={styles.credentialField}
                           type="text"
                           value={username}
                           onChange={(e) => setUsername(e.target.value)}
                           /*placeholder="Username"*//>
                    <label>Password:</label>
                    <input className={styles.credentialField}
                           type="password"
                           value={password}
                           onChange={(e) => setPassword(e.target.value)}
                           /*placeholder="Password"*//>
                    <button id={styles.signInButton}
                           type="submit">Sign In</button>
                </form>
                <p>No account? Sign up <a href="/signup">here</a>!</p>
            </div>
        </div>
    )
}

export default Login;