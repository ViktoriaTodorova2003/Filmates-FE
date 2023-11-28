//import styles from "./css/signup.module.css";

import styles from "./css/signup.module.css";

const SignUp = () => {
    return (
        <div id={styles.signupBox}>
            <div>
                <h2>Please, input the username and password</h2>
                <form className={styles.signupForm}>
                    <label>Username:</label>
                    <input className={styles.credentialSignup}
                           type="text"
                        /*placeholder="Username"*//>
                    <label>Password:</label>
                    <input className={styles.credentialSignup}
                           type="text"
                        /*placeholder="Password"*//>
                    <button id={styles.signupButton}
                            type="submit">Sign In</button>
                </form>
            </div>
        </div>
    )
}

export default SignUp;