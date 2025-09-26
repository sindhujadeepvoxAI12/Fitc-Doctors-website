import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        name: ""
    });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError(""); // Clear error when user starts typing
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!isLogin) {
            // Signup validation
            if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
                setError("All fields are required");
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                setError("Passwords do not match");
                return;
            }
            if (formData.password.length < 6) {
                setError("Password must be at least 6 characters");
                return;
            }
            
            // Simulate successful signup
            alert("Account created successfully! You can now login.");
            setIsLogin(true);
            setFormData({ email: "", password: "", confirmPassword: "", name: "" });
            return;
        }

        // Login validation
        if (!formData.email || !formData.password) {
            setError("Email and password are required");
            return;
        }

        // Check credentials
        if (formData.email === "admin@gmail.com" && formData.password === "123") {
            // Doctor dashboard access
            navigate("/dashboard");
        } else if (formData.email === "user@gmail.com" && formData.password === "123") {
            // Patient dashboard access
            navigate("/patients-dashboard");
        } else {
            setError("Invalid email or password");
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setFormData({ email: "", password: "", confirmPassword: "", name: "" });
        setError("");
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <h1>{isLogin ? "Login" : "Sign Up"}</h1>
                    <p>{isLogin ? "Welcome back! Please sign in to your account." : "Create your account to get started."}</p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="Enter your full name"
                                required={!isLogin}
                            />
                        </div>
                    )}

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {!isLogin && (
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                placeholder="Confirm your password"
                                required={!isLogin}
                            />
                        </div>
                    )}

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="submit-btn">
                        {isLogin ? "Login" : "Sign Up"}
                    </button>
                </form>

                <div className="login-footer">
                    <p>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button type="button" onClick={toggleMode} className="toggle-btn">
                            {isLogin ? "Sign Up" : "Login"}
                        </button>
                    </p>
                </div>

                <div className="demo-credentials">
                    <h3>Demo Credentials:</h3>
                    <div className="credential-item">
                        <strong>Doctor Dashboard:</strong> admin@gmail.com / 123
                    </div>
                    <div className="credential-item">
                        <strong>Patient Dashboard:</strong> user@gmail.com / 123
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;