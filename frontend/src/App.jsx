import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Chat from './components/Chat';
import UsersList from './components/UsersList';
import './App.css';

function App() {
    const [currentUser, setCurrentUser] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    // Check if user is already logged in
    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setCurrentUser(JSON.parse(savedUser));
        }
    }, []);

    const handleLoginSuccess = (userData) => {
        setCurrentUser(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        setCurrentUser(null);
        setSelectedUser(null);
    };

    if (!currentUser) {
        return <Auth onLoginSuccess={handleLoginSuccess} />;
    }

    return (
        <div className="app-container">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>CHAT-APP </h2>
                    <div className="current-user-info">
                        <p>Logged in as: <strong>{currentUser.username}</strong></p>
                    </div>
                </div>

                <UsersList
                    currentUser={currentUser}
                    onUserSelect={setSelectedUser}
                    selectedUser={selectedUser}
                />

                <div className="sidebar-footer">
                    <button className="logout-button" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>

            <div className="chat-section">
                {selectedUser ? (
                    <Chat
                        currentUser={currentUser}
                        selectedUser={selectedUser}
                        onBack={() => setSelectedUser(null)}
                    />
                ) : (
                    <div className="chat-placeholder">
                        <p>👋 Welcome, {currentUser.username}!</p>
                        <p>Select a user from the sidebar to start chatting</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
