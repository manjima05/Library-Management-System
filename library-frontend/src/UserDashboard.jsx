import { Link } from "react-router-dom";

function UserDashboard() {
  return (
    <div className="user-dashboard">
      <h1>User Dashboard</h1>
      <p>Welcome to Library Management System</p>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h2>Books</h2>
          <Link to="/books">
            <button>View Books</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Categories</h2>
          <Link to="/categories">
            <button>View Categories</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Authors</h2>
          <Link to="/authors">
            <button>View Authors</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Borrow Books</h2>
          <Link to="/borrow/add">
            <button>Borrow a Book</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>My Borrowings</h2>
          <Link to="/borrow">
            <button>View My Borrowings</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>Borrow History</h2>
          <Link to="/borrow-history">
            <button>View Borrow History</button>
          </Link>
        </div>

        <div className="dashboard-card">
          <h2>My Profile</h2>
          <Link to="/profile">
            <button>View Profile</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
