import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
 const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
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

  // Submit registration data to the backend
  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await registerUser(formData);

      console.log("Registration successful:", result);

    //   alert("Registration successful! Please log in.");

      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
    }
  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>Create an Account</h1>
        <p>Register to get started with Pro-Tasker.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">User Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your user name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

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
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />

            <small className="password-hint">
            Password must be at least 6 characters.
            </small>
          </div>
            {error && <p className="error-message">{error}</p>}
          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;