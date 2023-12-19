//import styles from "./css/signup.module.css";

import styles from "./css/signup.module.css";

const SignUp = () => {
    return (
        <div id={styles.signupBox}>
            <div>
                <h2>Please, input a username, name and a password</h2>
                <form className={styles.signupForm}>
                    <label className={styles.credentialLabel}>Username:</label>
                    <input className={styles.credentialSignup}
                           type="text"
                        /*placeholder="Username"*//>
                    <label className={styles.credentialLabel}>Name:</label>
                    <input className={styles.credentialSignup}
                           type="text"
                        /*placeholder="Username"*//>
                    <label className={styles.credentialLabel}>Password:</label>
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