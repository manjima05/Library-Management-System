import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "./Api";

function AddBook() {
  // Page navigation cheyyan useNavigate use cheyyunnu.
  const navigate = useNavigate();

  // Book form data store cheyyan state.
  const [form, setForm] = useState({
    title: "",
    isbn: "",
    price: "",
    published_date: "",
    stock: "",
    category: "",
    author: "",
  });

  // Categories API-il ninnum kittunna data store cheyyunnu.
  const [categories, setCategories] = useState([]);

  // Authors API-il ninnum kittunna data store cheyyunnu.
  const [authors, setAuthors] = useState([]);

  // Backend validation errors store cheyyunnu.
  const [errors, setErrors] = useState({});

  // Component load aakumbol categories and authors fetch cheyyunnu.
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Ella categories-um fetch cheyyunnu.
        // Backend page_size maximum 100 aanu.
        const categoryResponse = await API.get("categories/?page_size=100");

        // Ella authors-um fetch cheyyunnu.
        const authorResponse = await API.get("authors/?page_size=100");

        // Pagination response aanenkil results edukkunnu.
        // Array response aanenkil ath thanne edukkunnu.
        const categoryList = Array.isArray(categoryResponse.data?.results)
          ? categoryResponse.data.results
          : Array.isArray(categoryResponse.data)
            ? categoryResponse.data
            : [];

        // Authors data array aayi edukkunnu.
        const authorList = Array.isArray(authorResponse.data?.results)
          ? authorResponse.data.results
          : Array.isArray(authorResponse.data)
            ? authorResponse.data
            : [];

        // Categories state-il store cheyyunnu.
        setCategories(categoryList);

        // Authors state-il store cheyyunnu.
        setAuthors(authorList);
      } catch (error) {
        // API error console-il display cheyyunnu.
        console.log(error.response?.data || error);
      }
    };

    // fetchData function call cheyyunnu.
    fetchData();
  }, []);

  // Input field-il value change aakumbol execute aakunnu.
  const handleChange = (e) => {
    // Form state update cheyyunnu.
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Form submit cheyyumbol execute aakunnu.
  const handleSubmit = async (e) => {
    // Page refresh prevent cheyyunnu.
    e.preventDefault();

    // Previous validation errors clear cheyyunnu.
    setErrors({});

    try {
      // Book data backend API-lekku POST cheyyunnu.
      await API.post("books/", form);

      // Book add successful message display cheyyunnu.
      alert("Book added successfully!");

      // Books page-lekku navigate cheyyunnu.
      navigate("/books");
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Backend validation errors state-il save cheyyunnu.
      setErrors(error.response?.data || {});
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Add Book</h2>

        <div>
          <label>Title</label>
          <br />

          <input
            name="title"
            placeholder="Enter book title"
            value={form.title}
            onChange={handleChange}
            required
          />

          {errors.title && <p>{errors.title}</p>}
        </div>

        <br />

        <div>
          <label>ISBN</label>
          <br />

          <input
            name="isbn"
            placeholder="Enter ISBN"
            value={form.isbn}
            onChange={handleChange}
            required
          />

          {errors.isbn && <p>{errors.isbn}</p>}
        </div>

        <br />

        <div>
          <label>Price</label>
          <br />

          <input
            type="number"
            name="price"
            placeholder="Enter price"
            value={form.price}
            onChange={handleChange}
            step="0.01"
            required
          />

          {errors.price && <p>{errors.price}</p>}
        </div>

        <br />

        <div>
          <label>Published Date</label>
          <br />

          <input
            type="date"
            name="published_date"
            value={form.published_date}
            onChange={handleChange}
            required
          />

          {errors.published_date && <p>{errors.published_date}</p>}
        </div>

        <br />

        <div>
          <label>Stock</label>
          <br />

          <input
            type="number"
            name="stock"
            placeholder="Enter stock"
            value={form.stock}
            onChange={handleChange}
            required
          />

          {errors.stock && <p>{errors.stock}</p>}
        </div>

        <br />

        <div>
          <label>Category</label>
          <br />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>

            {/* Database-il ninnum kittiya categories dropdown-il display cheyyunnu. */}
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {errors.category && <p>{errors.category}</p>}
        </div>

        <br />

        <div>
          <label>Author</label>
          <br />

          <select
            name="author"
            value={form.author}
            onChange={handleChange}
            required
          >
            <option value="">Select Author</option>

            {/* Database-il ninnum kittiya authors dropdown-il display cheyyunnu. */}
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>

          {errors.author && <p>{errors.author}</p>}
        </div>

        <br />

        {/* Form submit cheyyanulla button. */}
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;
