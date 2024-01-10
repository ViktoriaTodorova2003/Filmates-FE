import { useState, useEffect } from 'react';
import { Client } from '@stomp/stompjs';
//import { v4 as uuidv4 } from 'uuid';
import ChatMessagesPlaceholder from '../components/ChatMessagesPlaceHolder';
//import SendMessagePlaceholder from '../components/SendMessagePlaceholder';
//import UsernamePlaceholder from '../components/UsernamePlaceholder';

function NotificationPage() {
    const [stompClient, setStompClient] = useState();
    //const [username, setUsername] = useState();
    const [messagesReceived, setMessagesReceived] = useState([]);

    useEffect(() => {
        const setupStompClient = () => {
            const client = new Client({
                brokerURL: 'ws://localhost:8080/ws',
                reconnectDelay: 5000,
                heartbeatIncoming: 4000,
                heartbeatOutgoing: 4000
            });

            client.onConnect = () => {
                client.subscribe('/topic/publicmessages', (data) => {
                    onMessageReceived(data);
                });
            };

            client.activate();
            setStompClient(client);

            return () => {
                // Cleanup function
                client.deactivate();
                setStompClient(null);
            };
        };

        const cleanupAndSetupStompClient = setupStompClient();

        // Cleanup function for unmounting
        return () => {
            cleanupAndSetupStompClient();
        };
    }, []);

    // send the data using Stomp
    /*const sendMessage = (newMessage) => {
        const payload = { 'id': uuidv4(), 'from': username, 'to': newMessage.to, 'text': newMessage.text };
        if (payload.to) {
            stompClient.publish({ 'destination': `/user/${payload.to}/queue/inboxmessages`, body: JSON.stringify(payload) });
        } else {
            stompClient.publish({ 'destination': '/topic/publicmessages', body: JSON.stringify(payload) });
        }
    };*/

    // display the received data
    const onMessageReceived = (data) => {
        console.log(data);
        const message = JSON.parse(data.body);
        setMessagesReceived(messagesReceived => [...messagesReceived, message]);
    };

    /*useEffect(() => {
        setupStompClient();
    }, []);*/


    return (
        <div className="App">
            <br></br>
            <ChatMessagesPlaceholder messagesReceived={messagesReceived} />
        </div>
    );

}

export default NotificationPage;