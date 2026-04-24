import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { ToastContext } from "../contexts/ToastContext";
import api from "../services/api";

export default function Login() {
    const auth = useContext(AuthContext);
    const toast = useContext(ToastContext);
    const nav = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const [showSocial, setShowSocial] = useState(null); // "gmail" | "facebook"
    const [socialEmail, setSocialEmail] = useState("");
    const [socialName, setSocialName] = useState("");

    // Forgot Password
    const [showForgotPassword, setShowForgotPassword] = useState(false);
    const [resetEmail, setResetEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [resetting, setResetting] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await auth.login({ email, password });
            toast.success("Login successful! Welcome back!");
            nav("/");
        } catch (error) {
            console.error("Login error:", error);
            const errorMsg = error.response?.data?.message || "Invalid email or password";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    }

    async function doSocial() {
        // Validation
        if (!socialName.trim()) {
            toast.warning("Please enter your name");
            return;
        }
        if (!socialEmail.trim()) {
            toast.warning("Please enter your email");
            return;
        }

        setLoading(true);
        try {
            // For login: check if user exists in database
            await auth.socialLogin({ provider: showSocial, email: socialEmail, name: socialName, mode: 'login' });
            toast.success(`Logged in with ${showSocial === 'gmail' ? 'Google' : 'Facebook'} !`);
            setShowSocial(null);
            setSocialEmail("");
            setSocialName("");
            nav("/");
        } catch (error) {
            console.error("Social login error:", error);
            const errorMsg = error.response?.data?.message || "Account not found. Please sign up first.";
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    }

    async function handleForgotPassword(e) {
        e.preventDefault();
        // Validation
        if (!resetEmail.trim()) {
            toast.warning("Please enter your email");
            return;
        }
        if (!newPassword.trim()) {
            toast.warning("Please enter new password");
            return;
        }
        if (newPassword.length < 6) {
            toast.warning("Password must be at least 6 characters");
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setResetting(true);
        try {
            await api.post('/api/auth/forgot-password', {
                email: resetEmail,
                newPassword: newPassword
            });
            toast.success("Password reset successfully! You can now login.");
            setShowForgotPassword(false);
            setResetEmail("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (error) {
            console.error("Password reset error:", error);
            const errorMsg = error.response?.data?.message || "Email not found. Please check your email.";
            toast.error(errorMsg);
        } finally {
            setResetting(false);
        }
    }

    return (
        <div className="authPage">
            {/* Left Side - Illustration */}
            <div className="authLeftSide">
                <div className="authIllustration">
                    <img
                        src="/illustrations/login.svg"
                        alt="Shop with ease"
                        onError={(e) => {
                            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F85606' opacity='0.1' width='400' height='400'/%3E%3Ctext x='50%' y='50%' font-family='Arial' font-size='20' fill='%23F85606' text-anchor='middle' dominant-baseline='middle'%3E🛒 Welcome to Daraz 🛍️%3C/text%3E%3C/svg%3E";
                        }}
                    />
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="authRightSide">
                <div className="authCard">
                    <h2>Welcome back!</h2>
                    <p className="subtitle">Login to your account to continue shopping</p>

                    <form onSubmit={submit} className="authForm">
                        <div className="formGroup">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="example@gmail.com"
                                required
                            />
                        </div>

                        <div className="formGroup">
                            <label>Password</label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    style={{ paddingRight: '45px' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: 'absolute',
                                        right: '12px',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '18px',
                                        padding: '4px'
                                    }}
                                >
                                    {showPassword ? '👁️' : '👁️‍🗨️'}
                                </button>
                            </div>
                        </div>

                        {/* Forgot Password Link */}
                        <div style={{ textAlign: 'right', marginTop: '-8px', marginBottom: '16px' }}>
                            <button
                                type="button"
                                onClick={() => setShowForgotPassword(true)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--daraz-primary)',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    textDecoration: 'underline'
                                }}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button className="primaryBtn" type="submit" disabled={loading}>
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <span className="spinner"></span>
                                    Logging in...
                                </span>
                            ) : (
                                "Login"
                            )}
                        </button>
                    </form>

                    <div className="or">or</div>

                    <div className="socialBtns">
                        <button className="social gmail" onClick={() => setShowSocial("gmail")}>
                            <span>📧</span> Google
                        </button>
                        <button className="social fb" onClick={() => setShowSocial("facebook")}>
                            <span>📘</span> Facebook
                        </button>
                    </div>

                    <p className="muted">
                        Don't have an account? <Link to="/signup">Create one</Link>
                    </p>
                </div>
            </div>

            {/* Social Login Modal */}
            {showSocial && (
                <div className="modalOverlay" onClick={() => setShowSocial(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>{showSocial === "gmail" ? "Login with Google" : "Login with Facebook"}</h3>
                        <p className="muted">
                            OAuth simulation for assignment. Credentials will be stored in database.
                        </p>

                        <div className="formGroup">
                            <label>Full Name</label>
                            <input
                                value={socialName}
                                onChange={(e) => setSocialName(e.target.value)}
                                placeholder="Your name"
                            />
                        </div>

                        <div className="formGroup">
                            <label>Email</label>
                            <input
                                value={socialEmail}
                                onChange={(e) => setSocialEmail(e.target.value)}
                                placeholder="you@example.com"
                                type="email"
                            />
                        </div>

                        <div className="modalActions">
                            <button className="linkBtn" onClick={() => setShowSocial(null)}>
                                Cancel
                            </button>
                            <button
                                className="primaryBtn"
                                onClick={doSocial}
                                disabled={loading}
                                style={{ padding: '14px 32px', minWidth: '140px' }}
                            >
                                {loading ? "Processing..." : "Continue"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Forgot Password Modal */}
            {showForgotPassword && (
                <div className="modalOverlay" onClick={() => setShowForgotPassword(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Reset Password</h3>
                        <p className="muted">
                            Enter your email and new password to reset your account password.
                        </p>

                        <form onSubmit={handleForgotPassword}>
                            <div className="formGroup">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    value={resetEmail}
                                    onChange={(e) => setResetEmail(e.target.value)}
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div className="formGroup">
                                <label>New Password</label>
                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Enter new password (min 6 characters)"
                                />
                            </div>

                            <div className="formGroup">
                                <label>Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="Re-enter new password"
                                />
                            </div>

                            <div className="modalActions">
                                <button
                                    type="button"
                                    className="linkBtn"
                                    onClick={() => setShowForgotPassword(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="primaryBtn"
                                    disabled={resetting}
                                    style={{ padding: '14px 32px', minWidth: '140px' }}
                                >
                                    {resetting ? "Resetting..." : "Reset Password"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
