import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./Api";

function AddMember() {
  const navigate = useNavigate();

  // Puthiya member details store cheyyan.
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  // Backend-il ninnum varunna validation errors store cheyyan.
  const [errors, setErrors] = useState({});

  // Input field-il value change aakumbol execute aakunnu.
  const handleChange = (e) => {
    // Input name and value retrieve cheyyunnu.
    const { name, value } = e.target;

    // Form data update cheyyunnu.
    setForm({
      ...form,
      [name]: value,
    });
  };

  // Form submit cheyyumbol execute aakunnu.
  const handleSubmit = async (e) => {
    // Page refresh prevent cheyyunnu.
    e.preventDefault();

    // Previous errors clear cheyyunnu.
    setErrors({});

    try {
      // Member details backend-il save cheyyunnu.
      await API.post("members/", form);

      alert("Member added successfully!");

      // Members listing page-lekku navigate cheyyunnu.
      navigate("/members");
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Backend validation errors state-il store cheyyunnu.
      setErrors(error.response?.data || {});
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Add Member</h2>

        <div>
          <label>Name</label>
          <br />

          <input
            type="text"
            name="name"
            placeholder="Enter member name"
            value={form.name}
            onChange={handleChange}
            required
          />

          {errors.name && <p>{errors.name}</p>}
        </div>

        <br />

        <div>
          <label>Phone Number</label>
          <br />

          <input
            type="text"
            name="phone"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          {errors.phone && <p>{errors.phone}</p>}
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

          {errors.email && <p>{errors.email}</p>}
        </div>

        <br />

        <div>
          <label>Address</label>
          <br />

          <textarea
            name="address"
            placeholder="Enter address"
            value={form.address}
            onChange={handleChange}
            required
          />

          {errors.address && <p>{errors.address}</p>}
        </div>

        <br />

        <button type="submit">Add Member</button>
      </form>
    </div>
  );
}

export default AddMember;
