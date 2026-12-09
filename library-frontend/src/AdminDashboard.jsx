import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "./Api";

function AdminDashboard() {
  // Dashboard statistics store cheyyan state.
  const [stats, setStats] = useState(null);

  // Data load aakunnath vare loading true aayirikkum.
  const [loading, setLoading] = useState(true);

  // Error message store cheyyan state.
  const [error, setError] = useState("");

  // Component load aakumbol dashboard statistics fetch cheyyunnu.
  useEffect(() => {
    let ignore = false;

    const loadStats = async () => {
      try {
        // Backend BookViewSet stats endpoint call cheyyunnu.
        const res = await API.get("books/stats/");

        if (!ignore) {
          // Backend response statistics state-il save cheyyunnu.
          setStats(res.data);

          // Error message clear cheyyunnu.
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          // API error message display cheyyunnu.
          setError(
            err.response?.data?.detail ||
              "Unable to load admin dashboard stats.",
          );
        }
      } finally {
        if (!ignore) {
          // Loading complete aakumbol false aakkunnu.
          setLoading(false);
        }
      }
    };

    // Dashboard statistics load cheyyunnu.
    loadStats();

    // Component unmount aakumbol request result ignore cheyyunnu.
    return () => {
      ignore = true;
    };
  }, []);

  // Data load aakunnath vare loading message display cheyyunnu.
  if (loading) {
    return (
      <div>
        <h2>Loading Admin Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Dashboard Heading */}
      <h1 style={{ color: "black" }}>Admin Dashboard</h1>

      {/* Error undenkil display cheyyunnu. */}
      {error && <p>{error}</p>}

      {/* Backend-il ninn statistics kittiyal display cheyyunnu. */}
      {stats && (
        <>
          {/* Dashboard Statistics */}
          <div className="dashboard-boxes">
            <div className="dashboard-box">
              <h3>Total Books</h3>
              <h2>{stats.total_books}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Total Authors</h3>
              <h2>{stats.total_authors}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Total Categories</h3>
              <h2>{stats.total_categories}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Total Members</h3>
              <h2>{stats.total_members}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Available Books</h3>
              <h2>{stats.available_books}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Out of Stock</h3>
              <h2>{stats.out_of_stock}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Borrowed Books</h3>
              <h2>{stats.borrowed_books}</h2>
            </div>

            <div className="dashboard-box">
              <h3>Returned Books</h3>
              <h2>{stats.returned_books}</h2>
            </div>
          </div>

          {/* Library Management */}
          <div className="management-section">
            <h2>Library Management</h2>

            <div className="management-cards">
              <Link to="/books" className="management-card">
                <h3>Manage Books</h3>
                <p>View, Add, Edit and Delete Books</p>
              </Link>

              <Link to="/categories" className="management-card">
                <h3>Manage Categories</h3>
                <p>Manage Book Categories</p>
              </Link>

              <Link to="/authors" className="management-card">
                <h3>Manage Authors</h3>
                <p>Manage Authors Details</p>
              </Link>

              <Link to="/members" className="management-card">
                <h3>Manage Members</h3>
                <p>View and Manage Members</p>
              </Link>

              <Link to="/borrow" className="management-card">
                <h3>Manage Borrows</h3>
                <p>Manage Borrow Records</p>
              </Link>

              <Link to="/borrow-history" className="management-card">
                <h3>Borrow History</h3>
                <p>View All Borrow Transactions</p>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
