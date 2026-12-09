import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "./Api";

function AddBorrow() {
  const navigate = useNavigate();

  // Login cheytha user admin aano ennu check cheyyunnu.
  const isAdmin = localStorage.getItem("role") === "admin";

  // Form data store cheyyunnu.
  const [form, setForm] = useState({
    member: "",
    book: "",
  });

  // Members list store cheyyunnu.
  const [members, setMembers] = useState([]);

  // Books list store cheyyunnu.
  const [books, setBooks] = useState([]);

  // Validation errors store cheyyunnu.
  const [errors, setErrors] = useState({});

  // Component load aakumbol members um books um retrieve cheyyunnu.
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Admin aanenkil mathram members retrieve cheyyunnu.
        if (isAdmin) {
          const memberResponse = await API.get("members/");

          // Pagination response aano ennu check cheyyunnu.
          const memberList = Array.isArray(memberResponse.data.results)
            ? memberResponse.data.results
            : Array.isArray(memberResponse.data)
              ? memberResponse.data
              : [];

          // Retrieved members state il store cheyyunnu.
          setMembers(memberList);
        }

        // Admininum normal memberinum books retrieve cheyyunnu.
        const bookResponse = await API.get("books/");

        // Pagination response aano ennu check cheyyunnu.
        const bookList = Array.isArray(bookResponse.data.results)
          ? bookResponse.data.results
          : Array.isArray(bookResponse.data)
            ? bookResponse.data
            : [];

        // Retrieved books state il store cheyyunnu.
        setBooks(bookList);
      } catch (error) {
        // API error console il display cheyyunnu.
        console.log(error.response?.data || error);
      }
    };

    fetchData();
  }, [isAdmin]);

  // Form fields change cheyyumbol state update cheyyunnu.
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Borrow form submit cheyyumbol execute cheyyunnu.
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Previous errors clear cheyyunnu.
    setErrors({});

    // Book ID mathram data il include cheyyunnu.
    const data = {
      book: form.book,
    };

    // Admin aanenkil selected member ID koodi send cheyyunnu.
    if (isAdmin) {
      data.member = form.member;
    }

    try {
      // Backend borrow API call cheyyunnu.
      await API.post("borrows/", data);

      // Successful borrowing message display cheyyunnu.
      alert("Book borrowed successfully!");

      // Borrow list page-lekku navigate cheyyunnu.
      navigate("/borrow");
    } catch (error) {
      // API error console il display cheyyunnu.
      console.log(error.response?.data || error);

      // Backend validation errors state il store cheyyunnu.
      setErrors(error.response?.data || {});
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Add Borrow</h2>

        {/* Admin aanenkil mathram Member dropdown display cheyyunnu. */}
        {isAdmin && (
          <div>
            <label>Member</label>
            <br />

            <select
              name="member"
              value={form.member}
              onChange={handleChange}
              required
            >
              <option value="">Select Member</option>

              {members.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>

            {/* Member validation error display cheyyunnu. */}
            {errors.member && <p>{errors.member}</p>}
          </div>
        )}

        <br />

        {/* Admininum Memberinum Book dropdown display cheyyunnu. */}
        <div>
          <label>Book</label>
          <br />

          <select
            name="book"
            value={form.book}
            onChange={handleChange}
            required
          >
            <option value="">Select Book</option>

            {books.map((book) => (
              <option key={book.id} value={book.id} disabled={book.stock <= 0}>
                {book.title}

                {book.stock <= 0 ? " (Out of Stock)" : ""}
              </option>
            ))}
          </select>

          {/* Book validation error display cheyyunnu. */}
          {errors.book && <p>{errors.book}</p>}
        </div>

        <br />

        {/* Borrow form submit cheyyan button. */}
        <button type="submit">Add Borrow</button>

        {/* General backend error display cheyyunnu. */}
        {errors.detail && <p>{errors.detail}</p>}
      </form>
    </div>
  );
}

export default AddBorrow;
