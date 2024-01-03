import styles from "./css/HomePage.module.css";
import homepageimage from "../../public/HomePageFilmates.jpg";

const HelloWorld = () => {
    return (
        <div className={styles.mainBox}>
            <div className={styles.textSide}>
                <h1>Filmates</h1>
                <p>Welcome to Filmates, your movie and TV buddy! Explore a treasure trove
                    of films and shows, from the newest releases to timeless favorites.
                    Filmates has it all, and it's easy to use! Find out about your favorite
                    movies, check what's trending, and discover hidden gems.  Connect
                    with other movie lovers, share your thoughts, and stay up-to-date
                    with the latest buzz.  Filmates – making your entertainment journey fun
                    and straightforward!</p>
            </div>
            <img id={styles.helloImage} src={homepageimage} alt={"helloImage"}/>
        </div>
    )
}

export default HelloWorld;