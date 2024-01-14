import styles from "./css/myprofile.module.css";
import {useEffect, useState} from "react";
import {getUserApi} from "../ApiConnections/GetUserApi.jsx";
import {editUser} from "../ApiConnections/EditUserApi.jsx";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const MyProfile = () => {

    const [password] = useState('password');
    const [username, setUsername] = useState();
    const [name, setName] = useState('');

    useEffect(() => {
        getUserApi()
            .then((response) => {
                setUsername(response.username);
                    setName(response.name || '')
            })
    }, []);

    const handleChanges = (event) => {
        event.preventDefault();
        console.log("start");
        console.log("new user name is: ", name);
        //setName(event.target.value);
        editUser(name).then(r => r.data);
        toast.success('Name has been changed successfully!');
        console.log("finish");
    }

    return (
        <div className={styles.detailsWrapper}>
            <h5 id={styles.title}>Here you can see your personal details</h5>
            <div className={styles.detailsGrid}>
                <label className={styles.detailsLabel}>Name:</label>
                <input className={styles.disabledField}
                       type="text"
                       value={name}
                       onChange={(event) => setName(event.target.value)} ></input>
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
            <button id={styles.editButton} onClick={handleChanges}>Save changes</button>
            <ToastContainer />
        </div>
    )
}

export default MyProfile;