import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/Auth.css";

function Auth() {
  // =========================
  // STATE MANAGEMENT
  // =========================
  // These states control which screen/form is visible
  const [isLogin, setIsLogin] = useState(true); // true = Login, false = Sign Up
  const [isForgotPassword, setIsForgotPassword] = useState(false); // NEW: true = Show forgot password screen
  const [role, setRole] = useState("passenger"); // User role (passenger or admin)
  
  // LOGIN FORM STATES - Stores what user types in login form
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  // SIGNUP FORM STATES - Stores what user types in signup form
  const [signupEmail, setSignupEmail] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  
  // FORGOT PASSWORD FORM STATES - NEW: Stores what user types in forgot password form
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  // =========================
  // CHECK IF USER ALREADY LOGGED IN
  // =========================
  // This runs once when component loads
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "admin") {
      navigate("/admin/dashboard");
    }

    if (role === "passenger") {
      navigate("/passenger/dashboard");
    }
  }, [navigate]);

  // =========================
  // HANDLE LOGIN FORM SUBMISSION
  // =========================
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page from refreshing

    // TODO: CONNECT TO BACKEND API HERE
    // Example:
    // const response = await fetch('/api/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ 
    //     email: loginEmail, 
    //     password: loginPassword 
    //   })
    // });
    // const data = await response.json();
    // if (data.success) {
    //   localStorage.setItem("role", data.role);
    //   navigate to dashboard...
    // }

    // For now, save role and navigate (replace this with backend response)
    localStorage.setItem("role", role);

    if (role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/passenger/dashboard");
    }
  };

  // =========================
  // HANDLE SIGNUP FORM SUBMISSION
  // =========================
  const handleSignup = (e) => {
    e.preventDefault();

    // TODO: CONNECT TO BACKEND API HERE
    // Example:
    // const response = await fetch('/api/signup', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ 
    //     email: signupEmail,
    //     name: signupName,
    //     password: signupPassword,
    //     role: role
    //   })
    // });

    localStorage.setItem("role", role);

    if (role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/passenger/dashboard");
    }
  };

  // =========================
  // NEW: HANDLE FORGOT PASSWORD SUBMISSION
  // =========================
  const handleForgotPassword = (e) => {
    e.preventDefault();

    // Check if both passwords match
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return; // Stop here if passwords don't match
    }

    // TODO: CONNECT TO BACKEND API HERE
    // Example:
    // const response = await fetch('/api/reset-password', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ 
    //     email: forgotEmail,
    //     newPassword: newPassword
    //   })
    // });
    // if (response.ok) {
    //   alert("Password reset successful!");
    //   // Clear form and go back to login
    // }

    alert("Password reset successful! Please login with your new password.");
    
    // Clear the forgot password form fields
    setForgotEmail("");
    setNewPassword("");
    setConfirmPassword("");
    
    // Go back to login screen
    setIsForgotPassword(false);
  };

  // =========================
  // RENDER FORGOT PASSWORD SCREEN
  // =========================
  // This entire card shows ONLY when isForgotPassword is true
  if (isForgotPassword) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Reset Your Password</h1>
          <p className="auth-subtitle">
            Enter your email and new password to reset
          </p>

          <form className="auth-form" onSubmit={handleForgotPassword}>
            {/* Email Field */}
            <div className="auth-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your registered email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                required
              />
            </div>

            {/* New Password Field */}
            <div className="auth-field">
              <label>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            {/* Confirm Password Field */}
            <div className="auth-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {/* Submit Button */}
            <button className="auth-submit-btn" type="submit">
              Reset Password
            </button>

            {/* Back to Login Button */}
            <button
              type="button"
              className="auth-back-link"
              onClick={() => setIsForgotPassword(false)}
            >
              ← Back to Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // =========================
  // RENDER LOGIN/SIGNUP SCREEN (Main Screen)
  // =========================
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">Welcome to Aeronex Airways</h1>
        <p className="auth-subtitle">
          Login or create an account to manage your bookings
        </p>

        {/* Toggle Buttons - Switch between Login and Sign Up */}
        <div className="auth-toggle">
          <button
            className={`auth-toggle-btn ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
            type="button"
          >
            Login
          </button>

          <button
            className={`auth-toggle-btn ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
            type="button"
          >
            Sign Up
          </button>
        </div>

        {/* Show LOGIN FORM or SIGNUP FORM based on isLogin state */}
        {isLogin ? (
          // =========================
          // LOGIN FORM
          // =========================
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>

            <button className="auth-submit-btn" type="submit">
              Login
            </button>

            {/* NEW: Forgot Password Link - Shows below Login button */}
            <button
              type="button"
              className="auth-forgot-link"
              onClick={() => setIsForgotPassword(true)}
            >
              Forgot Password?
            </button>
          </form>
        ) : (
          // =========================
          // SIGNUP FORM
          // =========================
          <form className="auth-form" onSubmit={handleSignup}>
            <div className="auth-field">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={signupPassword}
                onChange={(e) => setSignupPassword(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Register As</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="passenger">Passenger</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button className="auth-submit-btn" type="submit">
              Create Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Auth;