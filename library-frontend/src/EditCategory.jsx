import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./Api";

function EditCategory() {
  // URL-il ninnum category ID retrieve cheyyunnu.
  const { id } = useParams();

  // Update kazhinju vere page-lekku navigate cheyyan.
  const navigate = useNavigate();

  // Existing category details formData-il store cheyyunnu.
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Category details load aakunnundo enn check cheyyan.
  const [loading, setLoading] = useState(true);

  // Component load aakumbol selected category details fetch cheyyunnu.
  useEffect(() => {
    // Category ID use cheythu backend-il ninnum details retrieve cheyyunnu.
    API.get(`categories/${id}/`)
      .then((response) => {
        // API response-il ninnum category details edukkunnu.
        const category = response.data;

        // Existing category details formData-il set cheyyunnu.
        setFormData({
          name: category.name,
          description: category.description,
        });
      })
      .catch((error) => {
        // API error console-il display cheyyunnu.
        console.log(error.response?.data || error);

        // Category load cheyyan pattiyillenkil message display cheyyunnu.
        alert("Failed to load category");
      })
      .finally(() => {
        // API request complete aakumbol loading false aakkunnu.
        setLoading(false);
      });

    // Category ID change aakumbol useEffect veendum run aakum.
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
      // Selected category details backend-il update cheyyunnu.
      await API.patch(`categories/${id}/`, formData);

      // Update successful message display cheyyunnu.
      alert("Category updated successfully");

      // Categories listing page-lekku navigate cheyyunnu.
      navigate("/categories");
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Update fail aayal message display cheyyunnu.
      alert("Unable to update category");
    }
  };

  // Category details load aakunna samayath loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading category details...</h2>;
  }

  return (
    <div className="container">
      <h2>Edit Category</h2>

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

        <label>Description</label>

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        {/* Updated category details save cheyyunnu. */}
        <button type="submit">Update Category</button>

        {/* Changes cancel cheythu Categories page-lekku pokunnu. */}
        <button type="button" onClick={() => navigate("/categories")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditCategory;
