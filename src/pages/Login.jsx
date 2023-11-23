import styles from "./css/login.module.css";

const Login = () => {
    return (
        <div id={styles.logInBox}>
            <div>
                <h2>Please, input your credentials</h2>
                <form className={styles.loginForm}>
                    <label>Username:</label>
                    <input className={styles.credentialField}
                           type="text"
                           /*placeholder="Username"*//>
                    <label>Password:</label>
                    <input className={styles.credentialField}
                           type="text"
                           /*placeholder="Password"*//>
                    <button id={styles.signInButton}
                           type="submit">Sign In</button>
                </form>
                <p>No account? Sign up <a href="/addmovie">here</a>!</p>
            </div>
        </div>
    )
}

export default Login;