
const MessageReceived = (props) => {
    return (
        <div>
            {/* eslint-disable-next-line react/prop-types */}
            <p>{props.message}</p>
           {/* <b>{props.from}</b>: {props.text} {props.direct ? <b>(direct)</b> : ''}*/}
        </div>
    );
};

const HelloWorld = (props) => {
    return (
        <div>
        <h1>Hello Worlddd</h1>
            {/* eslint-disable-next-line react/prop-types */}
        {props.messagesReceived
            // eslint-disable-next-line react/prop-types
            //.filter(message => message.from !== props.username)
            // eslint-disable-next-line react/prop-types
            .map(message => <MessageReceived key={message.id} from={message.from} direct={message.to === props.username} text={message.text} />)}
        </div>
    )
}

export default HelloWorld;