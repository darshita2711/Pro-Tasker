import { Link,useLocation } from "react-router-dom";

function Login() {
  const location = useLocation();
//   console.log("Location state:", location.state); // Debugging line
  const registrationSuccess = location.state?.registered;

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Welcome Back!</h1>
        <p>Login to continue to Pro-Tasker.</p>

        {registrationSuccess && (
        <div className="auth-success">
            Registration successful! Please log in.
        </div>
        )}

        <form className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;