import styles from "./css/navigationBarAdmin.module.css";
import logoImage from "../../public/logoAndNameCropped.png";
import {Link} from "react-router-dom";
import TokenManager from "../ApiConnections/TokenManager.jsx";

const NavbarAdmin = () => {

    const handleLogout = ({ setClaims }) => {
        TokenManager.clear();
        setClaims(null);
    }

    return (
    <div className={styles.navbarbuttons}>
        <img id={styles.logo} src={logoImage} alt="Logo"/>
        <div></div>
        <Link to="/helloworld" className={styles.buttons}>Home</Link>
        <Link to="/addmovie" className={styles.buttons}>Add Movie</Link>
        <Link to="/viewusers" className={styles.buttons}>View Users</Link>
        <Link to="/myprofile" className={styles.buttons}>My Profile</Link>
        <Link to="/login" onClick={handleLogout} className={styles.buttons}>Log Out</Link>
    </div>
    );
}

export default NavbarAdmin;