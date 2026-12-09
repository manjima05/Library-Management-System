import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "./Api";

// Login component create cheyyunnu
// setAuth parent componentil ninn receive cheyyunna function aanu
function Login({ setAuth }) {
  // Page navigate cheyyan useNavigate use cheyyunnu
  const navigate = useNavigate();

  // Username store cheyyan state
  const [username, setUsername] = useState("");

  // Password store cheyyan state
  const [password, setPassword] = useState("");

  // Login error message store cheyyan state
  const [error, setError] = useState("");

  // Password show/hide cheyyan state
  const [showPassword, setShowPassword] = useState(false);

  // Login form submit cheyyumbol execute aakunna function
  const handleLogin = async (e) => {
    // Form submit cheyyumbol page refresh prevent cheyyunnu
    e.preventDefault();

    // Previous error message clear cheyyunnu
    setError("");

    // Login API request try cheyyunnu
    try {
      // Django backend login API lekku POST request ayakkunnu
      // Username and password send cheyyunnu
      const response = await API.post("login/", {
        username: username.trim(),
        password: password,
      });

      // Backend return cheyyunna user role retrieve cheyyunnu
      const role = response.data.role;

      // Backend valid role return cheythittundo ennu check cheyyunnu
      if (role !== "admin" && role !== "member") {
        throw new Error("Invalid user role.");
      }

      // 1. Save Tokens

      // Backend il ninn kittiya access token save cheyyunnu
      localStorage.setItem("access", response.data.access);

      // Backend il ninn kittiya refresh token save cheyyunnu
      localStorage.setItem("refresh", response.data.refresh);

      // 2. Save Role

      // User role localStorage il save cheyyunnu
      localStorage.setItem("role", role);

      // 3. Update Authentication

      // User login cheythu ennu parent component ne inform cheyyunnu
      // Login status and role update cheyyunnu
      setAuth({
        isLoggedIn: true,
        role: role,
      });

      // 4. Navigate Based on Role

      // Admin aanenkil Admin Dashboard lekku navigate cheyyunnu
      if (role === "admin") {
        navigate("/admin-dashboard");
      }

      // Normal user aanenkil User Dashboard lekku navigate cheyyunnu
      else {
        navigate("/user-dashboard");
      }
    } catch (error) {
      // Backend error console il display cheyyunnu
      console.log(error.response?.data || error);

      // Login fail aayal error message display cheyyunnu
      setError(
        error.response?.data?.detail ||
          error.message ||
          "Invalid username or password.",
      );
    }
  };

  return (
    // Login form create cheyyunnu
    <div>
      {/* Form submit cheyyumbol handleLogin execute cheyyum */}
      <form onSubmit={handleLogin}>
        <h2 style={{ color: "black" }}>Login</h2>

        <div>
          {/* Username label */}
          <label>Username</label>
          <br />

          {/* Username input field */}
          <input
            type="text"
            placeholder="Enter username"
            // State il ulla username display cheyyunnu
            value={username}
            // User type cheyyumbol username state update cheyyunnu
            onChange={(e) => setUsername(e.target.value)}
            // Username empty aanel submit allow cheyyilla
            required
          />
        </div>

        <br />

        <div>
          {/* Password label */}
          <label>Password</label>
          <br />

          {/* Password show/hide cheyyunna input field */}
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            // State il ulla password display cheyyunnu
            value={password}
            // User type cheyyumbol password state update cheyyunnu
            onChange={(e) => setPassword(e.target.value)}
            // Password empty aanel submit allow cheyyilla
            required
          />

          {/* Password show/hide button */}
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <br />

        {/* Login error undenkil display cheyyunnu */}
        {error && <p>{error}</p>}

        {/* Login form submit cheyyanulla button */}
        <button type="submit">Login</button>

        {/* Register page lekku link */}
        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
