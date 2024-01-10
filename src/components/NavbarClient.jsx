import styles from "./css/navigationBarClient.module.css";
import logoImage from "../../public/logoAndNameCropped.png";
import {Link} from "react-router-dom";
import TokenManager from "../ApiConnections/TokenManager.jsx";

const NavbarClient = () => {

    const handleLogout = ({ setClaims }) => {
        TokenManager.clear();
        setClaims(null);
    }

    return (
    <div className={styles.navbarbuttons}>
        <img id={styles.logo} src={logoImage} alt="Logo"/>
        <div></div>
        <Link to="/helloworld" className={styles.buttons}>Home</Link>
        <Link to="/allmovies" className={styles.buttons}>My List</Link>
        <Link to="/popular" className={styles.buttons}>Popular</Link>
        <Link to="/notificationpage" className={styles.buttons}>Notifications</Link>
        <Link to="/myprofile" className={styles.buttons}>My Profile</Link>
        <Link to="/login" onClick={handleLogout} className={styles.buttons}>Log Out</Link>
    </div>
    );
}

export default NavbarClient;