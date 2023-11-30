import styles from "./css/navigationBarClient.module.css";
import logoImage from "../../public/logoAndNameCropped.png";
import {Link} from "react-router-dom";

const navbarAllButtons = () => {
    return (
    <div className={styles.navbarbuttons}>
        <img id={styles.logo} src={logoImage} alt="Logo"/>
    </div>
    );
}

export default navbarAllButtons;