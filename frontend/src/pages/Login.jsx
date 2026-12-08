import { useState } from "react";
import { Link,useLocation,useNavigate} from "react-router-dom";
import { loginUser } from "../services/api";
import { useAuth } from "../context/AuthContext";



function Login() {
  const location = useLocation();
  const navigate = useNavigate();
    const { login } = useAuth();
//   console.log("Location state:", location.state); // Debugging line
  const registrationSuccess = location.state?.registered;

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Update form values when the user types
    function handleChange(event) {
      const { name, value } = event.target;

      setFormData({
        ...formData,
        [name]: value,
      });
    }
    //submit login data to the backend
    async function handleSubmit(event) {
      event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const result = await loginUser(formData);
            console.log("Login successful:", result);

            // Store the token in localStorage or a state management solution
            // localStorage.setItem("token", result.token);

            login(result.token);

            navigate("/"); // Redirect to the dashboard or any other page after successful login
        } catch (error) {
            setError(error.message);
        }finally {
            setLoading(false);
        }
    }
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

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
            {error && <p className="error-message">{error}</p>}

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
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