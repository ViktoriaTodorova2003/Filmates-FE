import styles from "./css/navigationBarClient.module.css";
import logoImage from "../../public/logoAndNameCropped.png";
import {Link} from "react-router-dom";

const navbarAllButtons = () => {
    return (
    <div className={styles.navbarbuttons}>
        <img id={styles.logo} src={logoImage} alt="Logo"/>
        <div></div>
        <Link to="/helloworld" className={styles.buttons}>Home</Link>
        <Link to="/allmovies" className={styles.buttons}>My List</Link>
        <Link to="/login" className={styles.buttons}>Log Out</Link>
    </div>
    );
}

export default navbarAllButtons;