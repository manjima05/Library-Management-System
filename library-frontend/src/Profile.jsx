import { useState, useEffect } from "react";
import API from "./Api";

function Profile() {
  // User profile details store cheyyan.
  const [profile, setProfile] = useState(null);

  // Member details edit cheyyan form state.
  const [form, setForm] = useState({
    name: "",
    phone_number: "",
    address: "",
  });

  // Edit mode check cheyyan.
  const [isEditing, setIsEditing] = useState(false);

  // Data load aakunna samayam check cheyyan.
  const [loading, setLoading] = useState(true);

  // Error message store cheyyan.
  const [error, setError] = useState("");

  // Success message store cheyyan.
  const [message, setMessage] = useState("");

  // Component load aakumbol profile details fetch cheyyunnu.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Backend profile API-lekku GET request ayakkunnu.
        const response = await API.get("profile/");

        // Profile details state-il save cheyyunnu.
        setProfile(response.data);

        // Member details form-il set cheyyunnu.
        if (response.data.member_profile) {
          setForm({
            name: response.data.member_profile.name || "",
            phone_number: response.data.member_profile.phone_number || "",
            address: response.data.member_profile.address || "",
          });
        }
      } catch (error) {
        // API error console-il display cheyyunnu.
        console.log(error.response?.data || error);

        setError(error.response?.data?.detail || "Unable to load profile.");
      } finally {
        // Loading complete aakumbol false aakkunnu.
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // User input change cheyyumbol execute aakunna function.
  const handleChange = (e) => {
    // Existing form values maintain cheythu new value update cheyyunnu.
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Own member profile update cheyyanulla function.
  const handleUpdate = async (e) => {
    // Form submit cheyyumbol page refresh prevent cheyyunnu.
    e.preventDefault();

    // Previous messages clear cheyyunnu.
    setError("");
    setMessage("");

    try {
      // Own Member profile update cheyyan PATCH request ayakkunnu.
      const response = await API.patch("members/me/", form);

      // Updated member details profile state-il save cheyyunnu.
      setProfile({
        ...profile,
        member_profile: response.data,
      });

      // Updated values form-il save cheyyunnu.
      setForm({
        name: response.data.name || "",
        phone_number: response.data.phone_number || "",
        address: response.data.address || "",
      });

      // Edit mode close cheyyunnu.
      setIsEditing(false);

      // Success message display cheyyunnu.
      setMessage("Profile updated successfully.");
    } catch (error) {
      // API error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Backend validation error display cheyyunnu.
      setError(
        error.response?.data?.phone_number?.[0] ||
          error.response?.data?.detail ||
          "Unable to update profile.",
      );
    }
  };

  // Profile load aakunnath vare loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading Profile...</h2>;
  }

  return (
    <div>
      <h2>My Profile</h2>

      {/* Error undenkil display cheyyunnu. */}
      {error && <p>{error}</p>}

      {/* Success message undenkil display cheyyunnu. */}
      {message && <p>{message}</p>}

      {/* Profile details available aanenkil display cheyyunnu. */}
      {profile && (
        <div>
          <h3>Account Details</h3>

          <p>
            <strong>Username:</strong> {profile.username}
          </p>

          <p>
            <strong>Email:</strong> {profile.email}
          </p>

          <h3>Member Details</h3>

          {profile.member_profile ? (
            <div>
              {isEditing ? (
                // Member details edit cheyyanulla form.
                <form onSubmit={handleUpdate}>
                  <div>
                    <label>Name</label>
                    <br />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <br />

                  <div>
                    <label>Phone Number</label>
                    <br />
                    <input
                      type="tel"
                      name="phone_number"
                      value={form.phone_number}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <br />

                  <div>
                    <label>Address</label>
                    <br />
                    <textarea
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <br />

                  <button type="submit">Save Changes</button>

                  <button
                    type="button"
                    onClick={() => {
                      setForm({
                        name: profile.member_profile.name || "",
                        phone_number: profile.member_profile.phone_number || "",
                        address: profile.member_profile.address || "",
                      });
                      setIsEditing(false);
                      setError("");
                    }}
                  >
                    Cancel
                  </button>
                </form>
              ) : (
                // Member details display cheyyunnu.
                <div>
                  <p>
                    <strong>Name:</strong> {profile.member_profile.name}
                  </p>

                  <p>
                    <strong>Phone:</strong>{" "}
                    {profile.member_profile.phone_number}
                  </p>

                  <p>
                    <strong>Address:</strong> {profile.member_profile.address}
                  </p>

                  <p>
                    <strong>Membership Date:</strong>{" "}
                    {profile.member_profile.membership_date}
                  </p>

                  <button
                    onClick={() => {
                      setMessage("");
                      setIsEditing(true);
                    }}
                  >
                    Edit Profile
                  </button>
                </div>
              )}
            </div>
          ) : (
            <p>Member profile not available.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Profile;
