import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { ToastContext } from "../contexts/ToastContext";

export default function Signup() {
  const auth = useContext(AuthContext);
  const toast = useContext(ToastContext);
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [showSocial, setShowSocial] = useState(null);
  const [socialEmail, setSocialEmail] = useState("");
  const [socialName, setSocialName] = useState("");

  // Password strength
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { level: 0, text: "", color: "" };
    if (pwd.length < 6) return { level: 1, text: "Weak", color: "#EF4444" };
    if (pwd.length < 10) return { level: 2, text: "Medium", color: "#F59E0B" };
    return { level: 3, text: "Strong", color: "#10B981" };
  };

  const strength = getPasswordStrength(password);

  async function submit(e) {
    e.preventDefault();
    if (!agreed) {
      toast.warning("Please agree to the terms and conditions");
      return;
    }
    setLoading(true);
    try {
      await auth.signup({ name, email, password });
      toast.success("Account created successfully! Welcome!");
      nav("/");
    } catch (error) {
      console.error("Signup error:", error);
      const errorMsg = error.response?.data?.message || "Signup failed. Email may already be in use.";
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
      // For signup: create account with social provider
      await auth.socialLogin({ provider: showSocial, email: socialEmail, name: socialName, mode: 'signup' });
      toast.success(`Account created with ${showSocial === 'gmail' ? 'Google' : 'Facebook'}!`);
      setShowSocial(null);
      setSocialEmail("");
      setSocialName("");
      nav("/");
    } catch (error) {
      console.error("Social signup error:", error);
      const errorMsg = error.response?.data?.message || "Signup failed. Email may already be registered.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="authPage">
      {/* Left Side - Illustration */}
      <div className="authLeftSide">
        <div className="authIllustration">
          <img
            src="/illustrations/signup.svg"
            alt="Join our community"
            onError={(e) => {
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%2300BCD4' opacity='0.1' width='400' height='400'/%3E%3Ctext x='50%' y='50%' font-family='Arial' font-size='20' fill='%2300BCD4' text-anchor='middle' dominant-baseline='middle'%3E🎉 Join Daraz Today! 🛍️%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="authRightSide">
        <div className="authCard">
          <h2>Create Account</h2>
          <p className="subtitle">Join thousands of happy shoppers</p>

          <form onSubmit={submit} className="authForm">
            <div className="formGroup">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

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
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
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

              {/* Password Strength Indicator */}
              {password && (
                <div style={{ marginTop: '8px' }}>
                  <div style={{
                    display: 'flex',
                    gap: '4px',
                    marginBottom: '4px'
                  }}>
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        style={{
                          flex: 1,
                          height: '4px',
                          borderRadius: '2px',
                          background: level <= strength.level ? strength.color : '#E5E7EB',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '12px', color: strength.color, fontWeight: '600' }}>
                    {strength.text}
                  </span>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
              <input
                type="checkbox"
                id="terms"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ marginTop: '4px', cursor: 'pointer' }}
              />
              <label htmlFor="terms" style={{ fontSize: '14px', color: 'var(--text-muted)', cursor: 'pointer' }}>
                I agree to the{' '}
                <a href="#" style={{ color: 'var(--daraz-primary)', fontWeight: '600' }}>
                  Terms & Conditions
                </a>
                {' '}and{' '}
                <a href="#" style={{ color: 'var(--daraz-primary)', fontWeight: '600' }}>
                  Privacy Policy
                </a>
              </label>
            </div>

            <button className="primaryBtn" type="submit" disabled={loading || !agreed}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span className="spinner"></span>
                  Creating account...
                </span>
              ) : (
                "Create Account"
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
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>

      {/* Social Signup Modal */}
      {showSocial && (
        <div className="modalOverlay" onClick={() => setShowSocial(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{showSocial === "gmail" ? "Sign up with Google" : "Sign up with Facebook"}</h3>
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
    </div>
  );
}
