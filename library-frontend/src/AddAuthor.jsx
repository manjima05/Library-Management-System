import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./Api";

function AddAuthor() {
  // Author add cheytha shesham vere page-lekku navigate cheyyan.
  const navigate = useNavigate();

  // Author form data store cheyyanulla state.
  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "",
  });

  // Backend-il ninnum kittunna validation errors store cheyyan.
  const [errors, setErrors] = useState({});

  // Input field-il value change aakumbol execute aakunnu.
  const handleChange = (e) => {
    // Input name and value use cheythu form state update cheyyunnu.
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
      // Author details backend API-lekku POST cheyyunnu.
      await API.post("authors/", form);

      // Author add successful aayal message display cheyyunnu.
      alert("Author added successfully!");

      // Authors listing page-lekku navigate cheyyunnu.
      navigate("/authors");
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
        <h2>Add Author</h2>

        <div>
          <label>Name</label>
          <br />

          <input
            type="text"
            name="name"
            placeholder="Enter author name"
            value={form.name}
            onChange={handleChange}
            required
          />

          {/* Name validation error undenkil display cheyyunnu. */}
          {errors.name && <p>{errors.name}</p>}
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* Email validation error undenkil display cheyyunnu. */}
          {errors.email && <p>{errors.email}</p>}
        </div>

        <br />

        <div>
          <label>Country</label>
          <br />

          <input
            type="text"
            name="country"
            placeholder="Enter country"
            value={form.country}
            onChange={handleChange}
            required
          />

          {/* Country validation error undenkil display cheyyunnu. */}
          {errors.country && <p>{errors.country}</p>}
        </div>

        <br />

        {/* Form submit cheythu author add cheyyunnu. */}
        <button type="submit">Add Author</button>
      </form>
    </div>
  );
}

export default AddAuthor;
