import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./Api";

function EditAuthor() {
  // URL-il ninnum author ID retrieve cheyyunnu.
  const { id } = useParams();

  // Update kazhinju vere page-lekku navigate cheyyan.
  const navigate = useNavigate();

  // Existing author details formData-il store cheyyunnu.
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
  });

  // Author details load aakunnundo enn check cheyyan.
  const [loading, setLoading] = useState(true);

  // Component load aakumbol selected author details fetch cheyyunnu.
  useEffect(() => {
    // Author ID use cheythu backend-il ninnum details retrieve cheyyunnu.
    API.get(`authors/${id}/`)
      .then((response) => {
        // API response-il ninnum author details edukkunnu.
        const author = response.data;

        // Existing author details formData-il set cheyyunnu.
        setFormData({
          name: author.name,
          email: author.email,
          country: author.country,
        });
      })
      .catch((error) => {
        // API error console-il display cheyyunnu.
        console.log(error.response?.data || error);

        // Author load cheyyan pattiyillenkil message display cheyyunnu.
        alert("Failed to load author");
      })
      .finally(() => {
        // API request complete aakumbol loading false aakkunnu.
        setLoading(false);
      });

    // Author ID change aakumbol useEffect veendum run aakum.
  }, [id]);

  // Input field-il value change aakumbol execute aakunnu.
  const handleChange = (e) => {
    // Input field name and value retrieve cheyyunnu.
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
      // Selected author details backend-il update cheyyunnu.
      await API.patch(`authors/${id}/`, formData);

      // Update successful message display cheyyunnu.
      alert("Author updated successfully");

      // Authors listing page-lekku navigate cheyyunnu.
      navigate("/authors");
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Update fail aayal message display cheyyunnu.
      alert("Unable to update author");
    }
  };

  // Author details load aakunna samayath loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading author details...</h2>;
  }

  return (
    <div className="container">
      <h2>Edit Author</h2>

      <form onSubmit={handleSubmit}>
        <label>Name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <label>Country</label>

        <input
          type="text"
          name="country"
          value={formData.country}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        {/* Updated author details save cheyyunnu. */}
        <button type="submit">Update Author</button>

        {/* Changes cancel cheythu Authors page-lekku pokunnu. */}
        <button type="button" onClick={() => navigate("/authors")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditAuthor;
