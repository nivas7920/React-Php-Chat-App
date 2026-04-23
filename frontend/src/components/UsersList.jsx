import React, { useState, useEffect, useCallback } from 'react';
import { getUsers } from '../services/api';
import '../styles/UsersList.css';

function UsersList({ currentUser, onUserSelect, selectedUser }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadUsers = useCallback(async () => {
        try {
            const response = await getUsers();
            if (response.data.success) {
                // Filter out current user
                const otherUsers = response.data.users.filter(user => user.id !== currentUser.id);
                setUsers(otherUsers);
                setError('');
            }
        } catch (err) {
            setError('Failed to load users');
        } finally {
            setLoading(false);
        }
    }, [currentUser.id]);

    useEffect(() => {
        loadUsers();
        const interval = setInterval(loadUsers, 5000);
        return () => clearInterval(interval);
    }, [loadUsers]);

    return (
        <div className="users-container">
            <div className="users-header">
                <h3>Users</h3>
            </div>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <div className="loading">Loading users...</div>
            ) : users.length === 0 ? (
                <div className="no-users">
                    <p>No other users available</p>
                </div>
            ) : (
                <ul className="users-list">
                    {users.map(user => (
                        <li
                            key={user.id}
                            className={`user-item ${selectedUser?.id === user.id ? 'active' : ''}`}
                            onClick={() => onUserSelect(user)}
                        >
                            <div className="user-avatar">{user.username.charAt(0).toUpperCase()}</div>
                            <div className="user-info">
                                <p className="user-name">{user.username}</p>
                                <p className="user-email">{user.email}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default UsersList;
