import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

import Navbar from "./Navbar";

// Dashboards
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";

// Profile
import Profile from "./Profile";

// Books
import Books from "./Books";
import AddBook from "./AddBook";
import EditBook from "./EditBook";

// Categories
import Category from "./Category";
import AddCategory from "./AddCategory";
import EditCategory from "./EditCategory";

// Authors
import Author from "./Author";
import AddAuthor from "./AddAuthor";
import EditAuthor from "./EditAuthor";

// Members
import Members from "./Members";
import AddMember from "./AddMember";
import EditMember from "./EditMember";

// Borrow
import Borrow from "./Borrow";
import AddBorrow from "./AddBorrow";
import BorrowHistory from "./BorrowHistory";

// Authentication
import Register from "./Register";
import Login from "./Login";

// Login cheythittundo ennu check cheyyunna component
function PrivateRoute({ children }) {
  const token = localStorage.getItem("access");

  // Token illenkil Login page lekku redirect cheyyunnu
  return token ? children : <Navigate to="/login" replace />;
}

// Admin users nu mathram access kodukkuna component
function AdminRoute({ role, children }) {
  const token = localStorage.getItem("access");

  // Login cheythittillenkil Login page lekku redirect cheyyunnu
  if (!token) return <Navigate to="/login" replace />;

  // Role load aayittillenkil login page lekku redirect cheyyunnu
  if (!role) return <Navigate to="/login" replace />;

  // Admin allenkil User Dashboard lekku redirect cheyyunnu
  if (role !== "admin") return <Navigate to="/user-dashboard" replace />;

  // Admin aanenkil requested page display cheyyunnu
  return children;
}

// Main App component
function App() {
  // Login status and user role store cheyyunnu
  const [auth, setAuth] = useState({
    isLoggedIn: !!localStorage.getItem("access"),
    role: localStorage.getItem("role") || null,
  });

  // Profile refresh cheyyanulla state
  const [profileKey, setProfileKey] = useState(0);

  return (
    <BrowserRouter>
      {/* Navbar il authentication details pass cheyyunnu */}
      <Navbar
        auth={auth}
        setAuth={setAuth}
        onProfileClick={() => setProfileKey((prev) => prev + 1)}
      />

      <Routes>
        {/* Register page */}
        <Route path="/register" element={<Register setAuth={setAuth} />} />

        {/* Login page */}
        <Route path="/login" element={<Login setAuth={setAuth} />} />

        {/* Home page - Role anusarich dashboard display cheyyunnu */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              {!auth.role ? (
                <Navigate to="/login" replace />
              ) : auth.role === "admin" ? (
                <Navigate to="/admin-dashboard" replace />
              ) : (
                <Navigate to="/user-dashboard" replace />
              )}
            </PrivateRoute>
          }
        />

        {/* Admin Dashboard - Admin only */}
        <Route
          path="/admin-dashboard"
          element={
            <AdminRoute role={auth.role}>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* User Dashboard - Normal user only */}
        <Route
          path="/user-dashboard"
          element={
            <PrivateRoute>
              {!auth.role ? (
                <Navigate to="/login" replace />
              ) : auth.role === "member" ? (
                <UserDashboard />
              ) : (
                <Navigate to="/admin-dashboard" replace />
              )}
            </PrivateRoute>
          }
        />

        {/* Profile - Logged in users */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile key={profileKey} />
            </PrivateRoute>
          }
        />

        {/* Books - Admin and User */}
        <Route
          path="/books"
          element={
            <PrivateRoute>
              <Books />
            </PrivateRoute>
          }
        />

        {/* Add Book - Admin only */}
        <Route
          path="/books/add"
          element={
            <AdminRoute role={auth.role}>
              <AddBook />
            </AdminRoute>
          }
        />

        {/* Edit Book - Admin only */}
        <Route
          path="/books/edit/:id"
          element={
            <AdminRoute role={auth.role}>
              <EditBook />
            </AdminRoute>
          }
        />

        {/* Categories - Admin and User */}
        <Route
          path="/categories"
          element={
            <PrivateRoute>
              <Category />
            </PrivateRoute>
          }
        />

        {/* Add Category - Admin only */}
        <Route
          path="/categories/add"
          element={
            <AdminRoute role={auth.role}>
              <AddCategory />
            </AdminRoute>
          }
        />

        {/* Edit Category - Admin only */}
        <Route
          path="/categories/edit/:id"
          element={
            <AdminRoute role={auth.role}>
              <EditCategory />
            </AdminRoute>
          }
        />

        {/* Authors - Admin and User */}
        <Route
          path="/authors"
          element={
            <PrivateRoute>
              <Author />
            </PrivateRoute>
          }
        />

        {/* Add Author - Admin only */}
        <Route
          path="/authors/add"
          element={
            <AdminRoute role={auth.role}>
              <AddAuthor />
            </AdminRoute>
          }
        />

        {/* Edit Author - Admin only */}
        <Route
          path="/authors/edit/:id"
          element={
            <AdminRoute role={auth.role}>
              <EditAuthor />
            </AdminRoute>
          }
        />

        {/* Members - Admin only */}
        <Route
          path="/members"
          element={
            <AdminRoute role={auth.role}>
              <Members />
            </AdminRoute>
          }
        />

        {/* Add Member - Admin only */}
        <Route
          path="/members/add"
          element={
            <AdminRoute role={auth.role}>
              <AddMember />
            </AdminRoute>
          }
        />

        {/* Edit Member - Admin only */}
        <Route
          path="/members/edit/:id"
          element={
            <AdminRoute role={auth.role}>
              <EditMember />
            </AdminRoute>
          }
        />

        {/* Borrow - Admin and User */}
        <Route
          path="/borrow"
          element={
            <PrivateRoute>
              <Borrow />
            </PrivateRoute>
          }
        />

        {/* Add Borrow - Admin and User */}
        <Route
          path="/borrow/add"
          element={
            <PrivateRoute>
              <AddBorrow />
            </PrivateRoute>
          }
        />

        {/* Borrow History - Admin and User */}
        <Route
          path="/borrow-history"
          element={
            <PrivateRoute>
              <BorrowHistory />
            </PrivateRoute>
          }
        />

        {/* Unknown URL aanel Home page lekku redirect cheyyunnu */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
