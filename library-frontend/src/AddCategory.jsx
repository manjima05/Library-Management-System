import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./Api";

function AddCategory() {
  // Add cheytha shesham vere page-lekku navigate cheyyan.
  const navigate = useNavigate();

  // Category form data store cheyyanulla state.
  const [form, setForm] = useState({
    name: "",
    description: "",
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
      // Category details backend API-lekku POST cheyyunnu.
      await API.post("categories/", form);

      // Category add successful aayal message display cheyyunnu.
      alert("Category added successfully!");

      // Categories listing page-lekku navigate cheyyunnu.
      navigate("/categories");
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
        <h2>Add Category</h2>

        <div>
          <label>Name</label>
          <br />

          <input
            type="text"
            name="name"
            placeholder="Enter category name"
            value={form.name}
            onChange={handleChange}
            required
          />

          {/* Name validation error undenkil display cheyyunnu. */}
          {errors.name && <p>{errors.name}</p>}
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />

          <textarea
            name="description"
            placeholder="Enter description"
            value={form.description}
            onChange={handleChange}
            required
          />

          {/* Description validation error undenkil display cheyyunnu. */}
          {errors.description && <p>{errors.description}</p>}
        </div>

        <br />

        {/* Form submit cheythu category add cheyyunnu. */}
        <button type="submit">Add Category</button>
      </form>
    </div>
  );
}

export default AddCategory;
