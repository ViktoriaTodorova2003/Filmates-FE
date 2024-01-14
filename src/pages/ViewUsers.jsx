import {useEffect, useState} from "react";
import {GetAllUsers} from "../ApiConnections/AllUsersApi.jsx";
import styles from "./css/viewusers.module.css";
import {DeleteUserApi} from "../ApiConnections/DeleteUserApi.jsx";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


// toast-configuration method,
// it is compulsory method.


const ViewUsers = () => {
    const allUsers = {
        allUserResponses: []
    }
    const [users, setUsers] = useState(allUsers);

    useEffect(() => {
        GetAllUsers()
            .then((response) => {
                setUsers(response)
            })
    }, []);

    const handleUserDelete = async (userId) => {
        console.log("Deletion start")
        await DeleteUserApi(userId);
        toast.success('User deleted successfully!');
        console.log("Deletion went through")
       /* DeleteUserApi(userId)
            .then(() => {
                // If the deletion is successful, update the state to reflect the changes
                setUsers((prevUsers) => ({
                    allUserResponses: prevUsers.allUserResponses.filter(
                        (user) => user.id !== userId
                    ),
                }));
            })
            .catch((error) => {
                // Handle errors, e.g., display an error message
                console.error("Error deleting user:", error);
            });
        console.log("User id is: " + userId)*/
    };


    return (
        <div  className={styles.userPanelWrapper}>
            {
            users["allUserResponses"].map((user) => (
                <div key={user.id}>
                    <div className={styles.userPanel}>
                        {user.id}. {user.name} (username: {user.username})
                        <button className={styles.userPanelButton}onClick={() => handleUserDelete(user.id)}>Delete User</button>
                    </div>

                </div>
            ))}
            <ToastContainer />
        </div>
    );
}

export default ViewUsers;