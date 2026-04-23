import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/api';
import '../styles/Auth.css';

function Auth({ onLoginSuccess }) {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError('');
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        try {
            const response = await registerUser(
                formData.username,
                formData.email,
                formData.password
            );
            
            if (response.data.success) {
                setError('');
                setFormData({
                    username: '',
                    email: '',
                    password: '',
                    confirmPassword: ''
                });
                setIsLogin(true);
                alert('Registration successful! Please login.');
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await loginUser(formData.email, formData.password);
            
            if (response.data.success) {
                setError('');
                const userData = response.data.user;
                localStorage.setItem('user', JSON.stringify(userData));
                onLoginSuccess(userData);
            } else {
                setError(response.data.message);
            }
        } catch (err) {
            setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1 className="auth-title">REAL-CHAT-APPLICATION</h1>
                
                {error && <div className="error-message">{error}</div>}

                {isLogin ? (
                    <form onSubmit={handleLogin} className="auth-form">
                        <h2>Login</h2>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                        />
                        <button type="submit" disabled={loading}>
                            {loading ? 'Logging in...' : 'Login'}
                        </button>
                        <p className="auth-toggle">
                            Don't have an account?{' '}
                            <span onClick={() => {
                                setIsLogin(false);
                                setError('');
                                setFormData({
                                    username: '',
                                    email: '',
                                    password: '',
                                    confirmPassword: ''
                                });
                            }}>
                                Register
                            </span>
                        </p>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="auth-form">
                        <h2>Register</h2>
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleInputChange}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleInputChange}
                            required
                        />
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            required
                        />
                        <button type="submit" disabled={loading}>
                            {loading ? 'Registering...' : 'Register'}
                        </button>
                        <p className="auth-toggle">
                            Already have an account?{' '}
                            <span onClick={() => {
                                setIsLogin(true);
                                setError('');
                                setFormData({
                                    username: '',
                                    email: '',
                                    password: '',
                                    confirmPassword: ''
                                });
                            }}>
                                Login
                            </span>
                        </p>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Auth;
