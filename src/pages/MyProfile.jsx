import styles from "./css/myprofile.module.css";
import {useEffect, useState} from "react";
import {getUserApi} from "../ApiConnections/GetUserApi.jsx";

const MyProfile = () => {

    const [password] = useState('password');
    const [username, setUsername] = useState();
    const [name, setName] = useState();

    useEffect(() => {
        getUserApi()
            .then((response) => {
                setUsername(response.username);
                    setName(response.name)
            })
    }, []);

    return (
        <div className={styles.detailsWrapper}>
            <h5 id={styles.title}>Here you can see your personal details</h5>
            <div className={styles.detailsGrid}>
                <label className={styles.detailsLabel}>Name:</label>
                <input className={styles.disabledField}
                       type="text"
                       value={name}></input>
                <label className={styles.detailsLabel}>Username:</label>
                <input id={styles.usernameField}
                       className={styles.disabledField}
                       type="text"
                       readOnly
                       value={username}></input>
                <label className={styles.detailsLabel}>Password:</label>
                <input id={styles.passwordField}
                       className={styles.disabledField}
                       type="password"
                       readOnly
                       value={password}></input>
            </div>
            <button id={styles.editButton}>Edit Details</button>
        </div>
    )
}

export default MyProfile;