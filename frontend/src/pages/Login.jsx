import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const AUTH_API = "http://localhost:5000/api/auth";

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginType, setLoginType] = useState('user'); // New: 'user' or 'admin'
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // No need to fetch users on login page
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`${AUTH_API}/login`, { email, password });
            if (response.data.ok) {
                const userData = response.data.data;
                console.log("Login User Data Details:", userData);
                localStorage.setItem('user', JSON.stringify(userData));
                setSuccessMessage('Sign in successfully!');

                setTimeout(() => {
                    const selectedRole = loginType === 'admin' ? 'admin' : 'user';
                    console.log("Selected Login Type:", loginType);
                    console.log("User Actual Role:", userData.role);

                    if (loginType === 'admin') {
                        if (userData.role === 'admin') {
                            navigate('/admin/dashboard');
                        } else {
                            alert(`Access Denied! You selected 'Administrator' but your account role is '${userData.role || 'user'}'.`);
                        }
                    } else {
                        navigate('/');
                    }
                }, 1500);
            }
        } catch (error) {
            alert("Login failed: " + (error.response?.data?.message || "Invalid credentials"));
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h2>WELCOME BACK</h2>
                <span className="login-subtitle">Please enter your details to sign in</span>
                {successMessage && <div className="success-message">{successMessage}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Sign in as</label>
                        <div style={{ display: 'flex', gap: '20px', marginTop: '5px' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontSize: '14px' }}>
                                <input
                                    type="radio"
                                    name="loginType"
                                    value="user"
                                    checked={loginType === 'user'}
                                    onChange={() => setLoginType('user')}
                                />
                                Customer
                            </label>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontSize: '14px', color: '#4f46e5', fontWeight: 'bold' }}>
                                <input
                                    type="radio"
                                    name="loginType"
                                    value="admin"
                                    checked={loginType === 'admin'}
                                    onChange={() => setLoginType('admin')}
                                />
                                Administrator
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="login-btn">Sign In</button>

                    <div className="footer-links">
                        <p>New to AJIO? <Link to="/signup">Create an account</Link></p>
                    </div>
                </form>
            </div>
        </div>
    );
};

