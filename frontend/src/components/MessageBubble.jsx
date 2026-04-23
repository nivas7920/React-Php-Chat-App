import React from 'react';
import '../styles/MessageBubble.css';

function MessageBubble({ message, isSender }) {
    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className={`message-bubble ${isSender ? 'sent' : 'received'}`}>
            <div className="message-content">
                <p>{message.message}</p>
                <span className="message-time">{formatTime(message.created_at)}</span>
            </div>
        </div>
    );
}

export default MessageBubble;
