import axios from 'axios';

const API_BASE_URL = 'http://localhost/chat-application/backend';



const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Auth APIs
export const registerUser = (username, email, password) => {
    return api.post('/auth/register.php', {
        username,
        email,
        password
    });
};

export const loginUser = (email, password) => {
    return api.post('/auth/login.php', {
        email,
        password
    });
};

// Users APIs
export const getUsers = () => {
    return api.get('/users/list.php');
};

// Chat APIs
export const sendMessage = (sender_id, receiver_id, message) => {
    return api.post('/chat/send.php', {
        sender_id,
        receiver_id,
        message
    });
};

export const fetchMessages = (user_id, other_user_id) => {
    return api.get('/chat/fetch.php', {
        params: {
            user_id,
            other_user_id
        }
    });
};

export default api;
