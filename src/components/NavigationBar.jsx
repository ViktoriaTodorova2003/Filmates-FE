import logoImage from 'public/logoAndNameCropped.png';
import './css/navigationBar.module.css';
import styles from './css/navigationBar.module.css';
const NavigationBar = () => {
    return (
        <header className={styles.navbar}>
            <div className={styles.navbarbuttons}>
                <img id={styles.logo} src={logoImage} alt="Logo" />
                <div></div>
                <p className={styles.buttons}>Home</p>
                <p className={styles.buttons}>My List</p>
                <p className={styles.buttons}>Friends</p>
                <p className={styles.buttons}>Settings</p>
                <p className={styles.buttons}>Sign Out</p>
                <p className={styles.buttons}>Log In</p>
            </div>
        </header>
    );
};

export default NavigationBar;
