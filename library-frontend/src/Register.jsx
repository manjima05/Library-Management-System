import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "./Api";

// Register component create cheyyunnu
// setAuth parent componentil ninn receive cheyyunna function aanu
function Register({ setAuth }) {
  // Page navigate cheyyan useNavigate use cheyyunnu
  const navigate = useNavigate();

  // Register forminte ella input values um oru state il store cheyyunnu
  const [form, setForm] = useState({
    // Username inte initial value empty string aanu
    username: "",
    name: "",
    email: "",
    phone_number: "",
    address: "",
    password: "",
    confirm_password: "",
  });

  // Backend il ninn varunna validation errors store cheyyan state create cheyyunnu
  const [errors, setErrors] = useState({});

  // User input field il type cheyyumbol execute aakunna function
  const handleChange = (e) => {
    // Existing form values maintain cheythu new input value update cheyyunnu
    setForm({
      // Spread operator use cheythu existing form values copy cheyyunnu
      ...form,

      // Input field inte name and value retrieve cheyyunnu
      // Corresponding field inte value update cheyyunnu
      [e.target.name]: e.target.value,
    });
  };

  // Register form submit cheyyumbol execute aakunna async function
  const handleSubmit = async (e) => {
    // Form submit cheyyumbol page refresh aakunnath prevent cheyyunnu
    e.preventDefault();

    // Previous validation errors clear cheyyunnu
    setErrors({});

    // API requests try cheyyunnu
    try {
      // 1. Register
      // Django backend register API lekku POST request ayakkunnu
      // Username, name, email, phone_number, address, password, confirm_password send cheyyunnu
      await API.post("register/", form);

      // 2. Auto Login
      // Registration success aayal automatically login API call cheyyunnu
      // Username and password backend lekku send cheyyunnu
      const res = await API.post("login/", {
        username: form.username,
        password: form.password,
      });

      // 3. Save Tokens

      // Backend il ninn kittiya access token localStorage il save cheyyunnu
      localStorage.setItem("access", res.data.access);

      // Backend il ninn kittiya refresh token localStorage il save cheyyunnu
      localStorage.setItem("refresh", res.data.refresh);

      // Backend il ninn kittiya user role localStorage il save cheyyunnu
      // Admin aanenkil admin, normal user aanenkil member save aakum
      localStorage.setItem("role", res.data.role);

      // 4. Navbar and Authentication Update

      // User login cheythu ennu App component ne inform cheyyunnu
      // Login status and role update cheyyunnu
      setAuth({
        isLoggedIn: true,
        role: res.data.role,
      });

      // 5. Navigate Based on Role

      // Admin aanenkil Admin Dashboard lekku navigate cheyyunnu
      if (res.data.role === "admin") {
        navigate("/admin-dashboard");
      }

      // Normal user aanenkil User Dashboard lekku navigate cheyyunnu
      else {
        navigate("/user-dashboard");
      }
    } catch (err) {
      // API request fail aayal backend error console il display cheyyunnu
      console.log(err.response?.data || err);

      // Backend il ninnulla validation errors state il store cheyyunnu
      setErrors(
        err.response?.data || {
          // Backend response illenkil general error message set cheyyunnu
          general: "Something went wrong.",
        },
      );
    }
  };

  return (
    // Register form create cheyyunnu
    <div>
      {/* Form submit cheyyumbol handleSubmit function execute cheyyum */}
      <form onSubmit={handleSubmit}>
        <h2 style={{ color: "black" }}>Register</h2>

        <div>
          {/* Username input field create cheyyunnu */}
          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
          />

          {errors.username && <p>{errors.username}</p>}
        </div>

        <div>
          {/* Name input field create cheyyunnu */}
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          {errors.name && <p>{errors.name}</p>}
        </div>

        <div>
          {/* Email input field create cheyyunnu */}
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {errors.email && <p>{errors.email}</p>}
        </div>

        <div>
          {/* Phone number input field create cheyyunnu */}
          <input
            name="phone_number"
            type="tel"
            placeholder="Phone Number"
            value={form.phone_number}
            onChange={handleChange}
            required
          />

          {errors.phone_number && <p>{errors.phone_number}</p>}
        </div>

        <div>
          {/* Address input field create cheyyunnu */}
          <textarea
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            required
          />

          {errors.address && <p>{errors.address}</p>}
        </div>

        <div>
          {/* Password input field create cheyyunnu */}
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {errors.password && <p>{errors.password}</p>}
        </div>

        <div>
          {/* Confirm password input field create cheyyunnu */}
          <input
            name="confirm_password"
            type="password"
            placeholder="Confirm Password"
            value={form.confirm_password}
            onChange={handleChange}
            required
          />

          {errors.confirm_password && <p>{errors.confirm_password}</p>}
        </div>

        {/* General error undenkil display cheyyunnu */}
        {errors.general && <p>{errors.general}</p>}

        {/* Register form submit cheyyanulla button */}
        <button type="submit">Register</button>

        {/* Already account ullavarkku Login page-lekku link kodukkunnu */}
        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
