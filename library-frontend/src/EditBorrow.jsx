import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./Api";

function EditBorrow() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    member: "",
    book: "",
    borrow_date: "",
    return_date: "",
    status: "",
  });

  const [members, setMembers] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`borrows/${id}/`)
      .then((response) => {
        const borrow = response.data;

        setFormData({
          member: borrow.member,
          book: borrow.book,
          borrow_date: borrow.borrow_date,
          return_date: borrow.return_date || "",
          status: borrow.status,
        });
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to load borrow details");
      })
      .finally(() => {
        setLoading(false);
      });

    API.get("members/")
      .then((response) => {
        setMembers(response.data.results || response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    API.get("books/")
      .then((response) => {
        setBooks(response.data.results || response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.patch(`borrows/${id}/`, formData);

      alert("Borrow updated successfully");

      navigate("/borrow");
    } catch (error) {
      console.log(error.response?.data || error);

      alert("Unable to update borrow");
    }
  };

  if (loading) {
    return <h2>Loading borrow details...</h2>;
  }

  return (
    <div className="container">
      <h2>Edit Borrow</h2>

      <form onSubmit={handleSubmit}>
        <label>Member</label>

        <select
          name="member"
          value={formData.member}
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

        <br />
        <br />

        <label>Book</label>

        <select
          name="book"
          value={formData.book}
          onChange={handleChange}
          required
        >
          <option value="">Select Book</option>

          {books.map((book) => (
            <option key={book.id} value={book.id}>
              {book.title}
            </option>
          ))}
        </select>

        <br />
        <br />

        <label>Borrow Date</label>
        <input
          type="date"
          name="borrow_date"
          value={formData.borrow_date}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Return Date</label>
        <input
          type="date"
          name="return_date"
          value={formData.return_date}
          onChange={handleChange}
        />

        <br />
        <br />

        <label>Status</label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="">Select Status</option>
          <option value="Borrowed">Borrowed</option>
          <option value="Returned">Returned</option>
        </select>

        <br />
        <br />

        <button type="submit">Update Borrow</button>

        <button type="button" onClick={() => navigate("/borrow")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditBorrow;
