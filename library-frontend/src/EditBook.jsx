import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./Api";

function EditBook() {
  // URL-il ninnum book ID retrieve cheyyunnu.
  const { id } = useParams();

  // Page navigation cheyyan useNavigate use cheyyunnu.
  const navigate = useNavigate();

  // Existing book details formData-il store cheyyunnu.
  const [formData, setFormData] = useState({
    title: "",
    isbn: "",
    price: "",
    published_date: "",
    stock: "",
    category: "",
    author: "",
  });

  // Categories data store cheyyunnu.
  const [categories, setCategories] = useState([]);

  // Authors data store cheyyunnu.
  const [authors, setAuthors] = useState([]);

  // Book details load aakunnundo enn check cheyyunnu.
  const [loading, setLoading] = useState(true);

  // Component load aakumbol book, categories, authors fetch cheyyunnu.
  useEffect(() => {
    // Selected book details API-il ninnum retrieve cheyyunnu.
    API.get(`books/${id}/`)
      .then((response) => {
        // API response-il ninnum book details edukkunnu.
        const book = response.data;

        // Existing book details formData-il set cheyyunnu.
        setFormData({
          title: book.title,
          isbn: book.isbn,
          price: book.price,
          published_date: book.published_date,
          stock: book.stock,
          category: book.category,
          author: book.author,
        });
      })
      .catch((error) => {
        // Book retrieve cheyyan pattiyillenkil error display cheyyunnu.
        console.log(error.response?.data || error);
        alert("Failed to load book");
      })
      .finally(() => {
        // Book details loading complete aakumbol false aakkunnu.
        setLoading(false);
      });

    // Categories API-il ninnum retrieve cheyyunnu.
    API.get("categories/?page_size=100")
      .then((response) => {
        // Pagination response aanenkil results edukkunnu.
        // Array response aanenkil ath thanne edukkunnu.
        const categoryList = Array.isArray(response.data?.results)
          ? response.data.results
          : Array.isArray(response.data)
            ? response.data
            : [];

        // Categories state-il save cheyyunnu.
        setCategories(categoryList);
      })
      .catch((error) => {
        // Category API error console-il display cheyyunnu.
        console.log(error.response?.data || error);
      });

    // Authors API-il ninnum retrieve cheyyunnu.
    API.get("authors/?page_size=100")
      .then((response) => {
        // Pagination response aanenkil results edukkunnu.
        // Array response aanenkil ath thanne edukkunnu.
        const authorList = Array.isArray(response.data?.results)
          ? response.data.results
          : Array.isArray(response.data)
            ? response.data
            : [];

        // Authors state-il save cheyyunnu.
        setAuthors(authorList);
      })
      .catch((error) => {
        // Author API error console-il display cheyyunnu.
        console.log(error.response?.data || error);
      });
  }, [id]);

  // Input field-il value change aakumbol execute aakunnu.
  const handleChange = (e) => {
    // Input name and value retrieve cheyyunnu.
    const { name, value } = e.target;

    // Form data update cheyyunnu.
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Form submit cheyyumbol execute aakunnu.
  const handleSubmit = async (e) => {
    // Page refresh prevent cheyyunnu.
    e.preventDefault();

    try {
      // Selected book details backend-il update cheyyunnu.
      await API.patch(`books/${id}/`, formData);

      // Update successful message display cheyyunnu.
      alert("Book updated successfully");

      // Books page-lekku navigate cheyyunnu.
      navigate("/books");
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Update fail aayal message display cheyyunnu.
      alert("Unable to update book");
    }
  };

  // Book details load aakunna samayath loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading book details...</h2>;
  }

  return (
    <div className="container">
      <h2>Edit Book</h2>

      <form onSubmit={handleSubmit}>
        <label>Title</label>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>ISBN</label>

        <input
          type="text"
          name="isbn"
          value={formData.isbn}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Price</label>

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          step="0.01"
          required
        />

        <br />
        <br />

        <label>Published Date</label>

        <input
          type="date"
          name="published_date"
          value={formData.published_date}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Stock</label>

        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Category</label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>

          {/* Existing categories dropdown-il display cheyyunnu. */}
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <br />
        <br />

        <label>Author</label>

        <select
          name="author"
          value={formData.author}
          onChange={handleChange}
          required
        >
          <option value="">Select Author</option>

          {/* Existing authors dropdown-il display cheyyunnu. */}
          {authors.map((author) => (
            <option key={author.id} value={author.id}>
              {author.name}
            </option>
          ))}
        </select>

        <br />
        <br />

        {/* Updated book details save cheyyunnu. */}
        <button type="submit">Update Book</button>

        {/* Changes cancel cheythu Books page-lekku pokunnu. */}
        <button type="button" onClick={() => navigate("/books")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditBook;
