import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "./Api";

function Books() {
  // Login cheytha user-ude role edukkunnu.
  const role = localStorage.getItem("role");

  // Books API-il ninnum kittunna books store cheyyanulla state.
  const [books, setBooks] = useState([]);

  // API data load aakunnundo enn check cheyyan.
  const [loading, setLoading] = useState(true);

  // API error vannal ath store cheyyan.
  const [error, setError] = useState("");

  // Ippo eth page aanu display cheyyunnath enn store cheyyunnu.
  // Initially page 1.
  const [page, setPage] = useState(1);

  // Total ethra pages und enn store cheyyunnu.
  const [totalPages, setTotalPages] = useState(1);

  // Delete kazhinju same page veendum API-il ninnum load cheyyan.
  const [reloadKey, setReloadKey] = useState(0);

  // Oru page-il maximum 5 books display cheyyum.
  const PAGE_SIZE = 5;

  // Page allenkil reloadKey change aakumbol ee useEffect run aakum.
  useEffect(() => {
    let ignore = false;

    const loadBooks = async () => {
      try {
        const response = await API.get(`books/?page=${page}`);

        if (!ignore) {
          const list = Array.isArray(response.data?.results)
            ? response.data.results
            : Array.isArray(response.data)
              ? response.data
              : [];

          setBooks(list);

          if (response.data?.count !== undefined) {
            setTotalPages(
              Math.max(1, Math.ceil(response.data.count / PAGE_SIZE)),
            );
          }

          setError("");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.response?.data?.detail || "Unable to fetch books.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadBooks();

    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  // Delete button click cheyyumbol ee function execute aakum.
  const handleDelete = async (id) => {
    // Admin-inu mathram delete cheyyan permission und.
    if (role !== "admin") return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`books/${id}/`);

      alert("Book deleted successfully!");

      if (books.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        setReloadKey((prev) => prev + 1);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Unable to delete book");
    }
  };

  // API data load cheyyunna samayath loading message display cheyyum.
  if (loading) {
    return (
      <div>
        <h2>Loading books...</h2>
      </div>
    );
  }

  return (
    <div>
      <h2>{role === "admin" ? "Books Management" : "Books"}</h2>

      {/* Admin-inu mathram Add Book option display cheyyunnu. */}
      {role === "admin" && (
        <Link to="/books/add">
          <button>Add Book</button>
        </Link>
      )}

      {/* Error undenkil error message display cheyyum. */}
      {error && <p>{error}</p>}

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>ISBN</th>
            <th>Price</th>
            <th>Published Date</th>
            <th>Stock</th>
            <th>Category</th>
            <th>Author</th>

            {/* Admin-inu mathram Action heading display cheyyunnu. */}
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.isbn}</td>
              <td>{book.price}</td>
              <td>{book.published_date}</td>
              <td>{book.stock}</td>
              <td>{book.category}</td>
              <td>{book.author}</td>

              {/* Admin-inu mathram Edit and Delete buttons display cheyyunnu. */}
              {role === "admin" && (
                <td>
                  <Link to={`/books/edit/${book.id}`}>
                    <button className="edit-btn">Edit</button>
                  </Link>

                  <button style={{ backgroundColor: "red" }}
                    className="delete-btn"
                    onClick={() => handleDelete(book.id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Books illaenkil ee message display cheyyum. */}
      {books.length === 0 && <p>No books found.</p>}

      {/* Pagination section. */}
      <div style={{ marginTop: "15px" }}>
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>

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

export default Books;
