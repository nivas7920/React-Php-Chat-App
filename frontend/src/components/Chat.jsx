import React, { useState, useEffect, useRef, useCallback } from 'react';
import { fetchMessages, sendMessage } from '../services/api';
import MessageBubble from './MessageBubble';
import '../styles/Chat.css';

function Chat({ currentUser, selectedUser, onBack }) {
    const [messages, setMessages] = useState([]);
    const [messageText, setMessageText] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const loadMessages = useCallback(async () => {
        if (!selectedUser) return;
        try {
            const response = await fetchMessages(currentUser.id, selectedUser.id);
            if (response.data.success) {
                setMessages(response.data.messages);
            }
        } catch (err) {
            console.error('Failed to fetch messages');
        }
    }, [currentUser.id, selectedUser]);

    // Load messages on mount and set up polling
    useEffect(() => {
        if (selectedUser) {
            loadMessages();
            const interval = setInterval(loadMessages, 1000);
            return () => clearInterval(interval);
        }
    }, [selectedUser, loadMessages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        
        if (!messageText.trim()) return;

        setLoading(true);
        try {
            const response = await sendMessage(
                currentUser.id,
                selectedUser.id,
                messageText
            );

            if (response.data.success) {
                setMessageText('');
                await loadMessages();
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError('Failed to send message');
        } finally {
            setLoading(false);
        }
    };

    if (!selectedUser) {
        return (
            <div className="chat-placeholder">
                <p>Select a user to start chatting</p>
            </div>
        );
    }

    return (
        <div className="chat-container">
            <div className="chat-header">
                <button className="back-button" onClick={onBack}>←</button>
                <h2>{selectedUser.username}</h2>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="messages-container">
                {messages.length === 0 ? (
                    <div className="no-messages">
                        <p>No messages yet. Start a conversation!</p>
                    </div>
                ) : (
                    messages.map(msg => (
                        <MessageBubble
                            key={msg.id}
                            message={msg}
                            isSender={msg.sender_id === currentUser.id}
                        />
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            <form className="message-form" onSubmit={handleSendMessage}>
                <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Type a message..."
                    disabled={loading}
                />
                <button type="submit" disabled={loading || !messageText.trim()}>
                    {loading ? 'Sending...' : 'Send'}
                </button>
            </form>
        </div>
    );
}

export default Chat;
