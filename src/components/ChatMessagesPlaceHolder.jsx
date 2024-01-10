const MessageReceived = (props) => {
    return (
        <div>
            <b>{props.from}</b>: {props.text} {props.direct ? <b>(direct)</b> : ''}
        </div>
    );
};

const ChatMessagesPlaceholder = (props) => {
    return (
        <>
            <h2>Messages:</h2>
            {props.messagesReceived
                .filter(message => message.from !== "bob")
                .map(message => <MessageReceived key={message.id} from={message.from} direct={message.to === "def not bob"} text={message.text} />)}
        </>
    );
}

export default ChatMessagesPlaceholder;