import {useEffect, useState} from "react";
import {GetAllUsers} from "../ApiConnections/AllUsersApi.jsx";
import styles from "../components/css/AllMovies.module.css";

const ViewUsers = () => {
    const allUsers = {
        allUserResponses: []
    }
    const [users, setUsers] = useState([]);

    useEffect(() => {
        GetAllUsers()
            .then((response) => {
                setUsers(response)
            })
    }, []);


    return (
        <div>
            {
            users["allUserResponses"].map((user) => (
                <div key={user.id}>
                    <p >{user.username}</p>
                </div>
            ))}
        </div>
    );
}

export default ViewUsers;