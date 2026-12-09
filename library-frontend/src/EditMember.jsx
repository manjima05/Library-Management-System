import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "./Api";

function EditMember() {
  // URL-il ninnum member ID retrieve cheyyunnu.
  const { id } = useParams();

  // Update kazhinju vere page-lekku navigate cheyyan.
  const navigate = useNavigate();

  // Member details store cheyyan.
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  // Member details load aakunnundo enn check cheyyan.
  const [loading, setLoading] = useState(true);

  // Component load aakumbol selected member details fetch cheyyunnu.
  useEffect(() => {
    // Member ID use cheythu backend-il ninnum details retrieve cheyyunnu.
    API.get(`members/${id}/`)
      .then((response) => {
        // API response-il ninnum member details edukkunnu.
        const member = response.data;

        // Existing member details formData-il set cheyyunnu.
        setFormData({
          name: member.name,
          phone: member.phone,
          email: member.email,
          address: member.address,
        });
      })
      .catch((error) => {
        // Backend error console-il display cheyyunnu.
        console.log(error.response?.data || error);

        alert("Failed to load member");
      })
      .finally(() => {
        // API request complete aakumbol loading false aakkunnu.
        setLoading(false);
      });

    // Member ID change aakumbol useEffect veendum execute aakum.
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
      // Updated member details backend-il save cheyyunnu.
      await API.patch(`members/${id}/`, formData);

      alert("Member updated successfully");

      // Members listing page-lekku navigate cheyyunnu.
      navigate("/members");
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      alert("Unable to update member");
    }
  };

  // Member details load aakunna samayam loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading member details...</h2>;
  }

  return (
    <div className="container">
      <h2>Edit Member</h2>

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

        <label>Phone Number</label>

        <input
          type="text"
          name="phone"
          value={formData.phone}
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

        <label>Address</label>

        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        {/* Updated member details save cheyyunnu. */}
        <button type="submit">Update Member</button>

        {/* Changes cancel cheythu Members page-lekku pokunnu. */}
        <button type="button" onClick={() => navigate("/members")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditMember;
