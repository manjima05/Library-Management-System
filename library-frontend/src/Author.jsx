import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "./Api";

function Authors() {
  // Login cheytha user-ude role edukkunnu.
  const role = localStorage.getItem("role");

  // Authors API-il ninnum kittunna data store cheyyanulla state.
  const [authors, setAuthors] = useState([]);

  // API data load aakunnundo enn check cheyyan.
  const [loading, setLoading] = useState(true);

  // API error message store cheyyan.
  const [error, setError] = useState("");

  // Ippo eth page aanu display cheyyunnath enn store cheyyunnu.
  // Initially page 1.
  const [page, setPage] = useState(1);

  // Total ethra pages und enn store cheyyunnu.
  const [totalPages, setTotalPages] = useState(1);

  // Delete kazhinju same page veendum load cheyyan.
  const [reloadKey, setReloadKey] = useState(0);

  // Oru page-il maximum 5 authors display cheyyum.
  const PAGE_SIZE = 5;

  // Page allenkil reloadKey change aakumbol useEffect run aakum.
  useEffect(() => {
    // Component unmount aayal API response update cheyyathirikkan.
    let ignore = false;

    // Authors API-il ninnum fetch cheyyanulla function.
    const loadAuthors = async () => {
      try {
        // Current page-ile authors API-il ninnum retrieve cheyyunnu.
        // Example: authors/?page=1
        const response = await API.get(`authors/?page=${page}`);

        if (!ignore) {
          // Pagination response aanenkil results edukkunnu.
          // Array response aanenkil ath thanne edukkunnu.
          const list = Array.isArray(response.data?.results)
            ? response.data.results
            : Array.isArray(response.data)
              ? response.data
              : [];

          // Authors state-il save cheyyunnu.
          setAuthors(list);

          // API response-il total count undenkil
          // total pages calculate cheyyunnu.
          if (response.data?.count !== undefined) {
            setTotalPages(
              Math.max(1, Math.ceil(response.data.count / PAGE_SIZE)),
            );
          }

          // Previous error undenkil clear cheyyunnu.
          setError("");
        }
      } catch (err) {
        // API request fail aayal error message set cheyyunnu.
        if (!ignore) {
          setError(err.response?.data?.detail || "Unable to fetch authors.");
        }
      } finally {
        // API request complete aakumbol loading false aakkunnu.
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    // loadAuthors function call cheyyunnu.
    loadAuthors();

    // Component cleanup function.
    return () => {
      ignore = true;
    };

    // Page allenkil reloadKey change aakumbol veendum API call cheyyum.
  }, [page, reloadKey]);

  // Delete button click cheyyumbol ee function execute aakum.
  const handleDelete = async (id) => {
    // Admin-inu mathram delete cheyyan permission und.
    if (role !== "admin") return;

    // Author delete cheyyano enn confirmation chodikkunnu.
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this author?",
    );

    // User Cancel click cheythal function stop cheyyum.
    if (!confirmDelete) return;

    try {
      // Selected author backend-il ninnum delete cheyyunnu.
      // Example: authors/5/
      await API.delete(`authors/${id}/`);

      // Delete successful aayal message display cheyyunnu.
      alert("Author deleted successfully!");

      // Current page-il oru author mathrame ullu.
      // Ath delete cheythal previous page-lekku pokunnu.
      if (authors.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        // Same page veendum API-il ninnum load cheyyunnu.
        setReloadKey((prev) => prev + 1);
      }
    } catch (error) {
      // Delete API error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // User-inu error message display cheyyunnu.
      alert("Unable to delete author");
    }
  };

  // API data load cheyyunna samayath loading message display cheyyunnu.
  if (loading) {
    return (
      <div>
        <h2>Loading authors...</h2>
      </div>
    );
  }

  return (
    <div>
      <h2>{role === "admin" ? "Authors Management" : "Authors"}</h2>

      {/* Admin-inu mathram Add Author option display cheyyunnu. */}
      {role === "admin" && (
        <Link to="/authors/add">
          <button>Add Author</button>
        </Link>
      )}

      {/* API error undenkil error message display cheyyunnu. */}
      {error && <p>{error}</p>}

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Country</th>

            {/* Admin-inu mathram Action heading display cheyyunnu. */}
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {/* Authors array-il ulla oro author-um display cheyyunnu. */}
          {authors.map((author) => (
            <tr key={author.id}>
              <td>{author.id}</td>
              <td>{author.name}</td>
              <td>{author.email}</td>
              <td>{author.country}</td>

              {/* Admin-inu mathram Edit and Delete buttons display cheyyunnu. */}
              {role === "admin" && (
                <td>
                  {/* Selected author edit cheyyanulla link. */}
                  <Link to={`/authors/edit/${author.id}`}>
                    <button className="edit-btn">Edit</button>
                  </Link>

                  {/* Selected author delete cheyyanulla button. */}
                  <button style={{ backgroundColor: "red" }}
                    className="delete-btn"
                    onClick={() => handleDelete(author.id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Authors illaenkil ee message display cheyyunnu. */}
      {authors.length === 0 && <p>No authors found.</p>}

      {/* Pagination section. */}
      <div style={{ marginTop: "15px" }}>
        {/* Previous page-lekku pokanulla button. */}
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        {/* Current page and total pages display cheyyunnu. */}
        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>

        {/* Next page-lekku pokanulla button. */}
        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Authors;
