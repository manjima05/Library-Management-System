import { NavLink, useNavigate } from "react-router-dom";

// Navbar component create cheyyunnu
// auth and setAuth App.jsx il ninn receive cheyyunnu
function Navbar({ auth, setAuth }) {
  // Page navigate cheyyan useNavigate use cheyyunnu
  const navigate = useNavigate();

  // Logout button click cheyyumbol execute aakunna function
  const logout = () => {
    // Access token localStorage il ninn remove cheyyunnu
    localStorage.removeItem("access");

    // Refresh token remove cheyyunnu
    localStorage.removeItem("refresh");

    // User role remove cheyyunnu
    localStorage.removeItem("role");

    // Username remove cheyyunnu
    localStorage.removeItem("username");

    // Email remove cheyyunnu
    localStorage.removeItem("email");

    // Authentication state update cheyyunnu
    setAuth({
      isLoggedIn: false,
      role: null,
    });

    // Logout kazhinju Login page lekku navigate cheyyunnu
    navigate("/login");
  };

  return (
    // Navigation bar create cheyyunnu
    <nav className="navbar">
      {/* Website title */}
      <h2 className="logo">Library Management</h2>

      {/* Navigation links */}
      <div className="nav-links">
        {/* User login cheythittundenkil */}
        {auth.isLoggedIn ? (
          <>
            {/* ADMIN NAVIGATION */}
            {auth.role === "admin" && (
              <>
                {/* Admin Dashboard link */}
                <NavLink to="/admin-dashboard">Dashboard</NavLink>

                {/* Books page */}
                <NavLink to="/books">Books</NavLink>

                {/* Categories page */}
                <NavLink to="/categories">Categories</NavLink>

                {/* Authors page */}
                <NavLink to="/authors">Authors</NavLink>

                {/* Members page */}
                <NavLink to="/members">Members</NavLink>

                {/* Borrow page */}
                <NavLink to="/borrow">Borrow</NavLink>

                {/* Borrow History page */}
                <NavLink to="/borrow-history">Borrow History</NavLink>
              </>
            )}

            {/* NORMAL USER NAVIGATION */}
            {auth.role === "member" && (
              <>
                {/* User Dashboard link */}
                <NavLink to="/user-dashboard">Dashboard</NavLink>

                {/* Books page */}
                <NavLink to="/books">Books</NavLink>

                {/* Categories page */}
                <NavLink to="/categories">Categories</NavLink>

                {/* Authors page */}
                <NavLink to="/authors">Authors</NavLink>

                {/* Borrow page */}
                <NavLink to="/borrow">Borrow</NavLink>

                {/* Borrow History page */}
                <NavLink to="/borrow-history">Borrow History</NavLink>

                {/* Profile page */}
                <NavLink to="/profile">Profile</NavLink>
              </>
            )}

            {/* Logout button */}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          // Login cheyyatha users nu display cheyyunna links
          <>
            {/* Login page link */}
            <NavLink to="/login">Login</NavLink>

            {/* Register page link */}
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
