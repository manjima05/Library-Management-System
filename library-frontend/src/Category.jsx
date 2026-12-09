import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "./Api";

function Categories() {
  // Login cheytha user-ude role edukkunnu.
  const role = localStorage.getItem("role");

  // Categories API-il ninnum kittunna data store cheyyanulla state.
  const [categories, setCategories] = useState([]);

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

  // Oru page-il maximum 5 categories display cheyyum.
  const PAGE_SIZE = 5;

  // Page allenkil reloadKey change aakumbol useEffect run aakum.
  useEffect(() => {
    // Component unmount aayal API response update cheyyathirikkan.
    let ignore = false;

    // Categories API-il ninnum fetch cheyyanulla function.
    const loadCategories = async () => {
      try {
        // Current page-ile categories API-il ninnum retrieve cheyyunnu.
        // Example: categories/?page=1
        const response = await API.get(`categories/?page=${page}`);

        if (!ignore) {
          // Pagination response aanenkil results edukkunnu.
          // Array response aanenkil ath thanne edukkunnu.
          const list = Array.isArray(response.data?.results)
            ? response.data.results
            : Array.isArray(response.data)
              ? response.data
              : [];

          // Categories state-il save cheyyunnu.
          setCategories(list);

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
          setError(err.response?.data?.detail || "Unable to fetch categories.");
        }
      } finally {
        // API request complete aakumbol loading false aakkunnu.
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    // loadCategories function call cheyyunnu.
    loadCategories();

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

    // Category delete cheyyano enn confirmation chodikkunnu.
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    // User Cancel click cheythal function stop cheyyum.
    if (!confirmDelete) return;

    try {
      // Selected category backend-il ninnum delete cheyyunnu.
      // Example: categories/5/
      await API.delete(`categories/${id}/`);

      // Delete successful aayal message display cheyyunnu.
      alert("Category deleted successfully!");

      // Current page-il oru category mathrame ullu.
      // Ath delete cheythal previous page-lekku pokunnu.
      if (categories.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        // Same page veendum API-il ninnum load cheyyunnu.
        setReloadKey((prev) => prev + 1);
      }
    } catch (error) {
      // Delete API error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // User-inu error message display cheyyunnu.
      alert("Unable to delete category");
    }
  };

  // API data load cheyyunna samayath loading message display cheyyunnu.
  if (loading) {
    return (
      <div>
        <h2>Loading categories...</h2>
      </div>
    );
  }

  return (
    <div>
      <h2>{role === "admin" ? "Categories Management" : "Categories"}</h2>

      {/* Admin-inu mathram Add Category option display cheyyunnu. */}
      {role === "admin" && (
        <Link to="/categories/add">
          <button>Add Category</button>
        </Link>
      )}

      {/* API error undenkil error message display cheyyunnu. */}
      {error && <p>{error}</p>}

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>

            {/* Admin-inu mathram Action heading display cheyyunnu. */}
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {/* Categories array-il ulla oro category-um display cheyyunnu. */}
          {categories.map((category) => (
            <tr key={category.id}>
              <td>{category.id}</td>
              <td>{category.name}</td>
              <td>{category.description}</td>

              {/* Admin-inu mathram Edit and Delete buttons display cheyyunnu. */}
              {role === "admin" && (
                <td>
                  {/* Selected category edit cheyyanulla link. */}
                  <Link to={`/categories/edit/${category.id}`}>
                    <button className="edit-btn">Edit</button>
                  </Link>

                  {/* Selected category delete cheyyanulla button. */}
                  <button
                    style={{ backgroundColor: "red" }}
                    className="delete-btn"
                    onClick={() => handleDelete(category.id)}
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Categories illaenkil ee message display cheyyunnu. */}
      {categories.length === 0 && <p>No categories found.</p>}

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

export default Categories;
