import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "./Api";

function Members() {
  // Backend-il ninnum members list store cheyyan.
  const [members, setMembers] = useState([]);

  // Data load aakunna samayam check cheyyan.
  const [loading, setLoading] = useState(true);

  // Error message store cheyyan.
  const [error, setError] = useState("");

  // Current page number.
  const [page, setPage] = useState(1);

  // Total pages store cheyyan.
  const [totalPages, setTotalPages] = useState(1);

  // Delete kazhinju list reload cheyyan.
  const [reloadKey, setReloadKey] = useState(0);

  // Oru page-il display cheyyunna members count.
  const PAGE_SIZE = 5;

  // Page change aakumbol members list fetch cheyyunnu.
  useEffect(() => {
    let ignore = false;

    const loadMembers = async () => {
      try {
        // Backend-il ninnum members list retrieve cheyyunnu.
        const response = await API.get(`members/?page=${page}`);

        if (!ignore) {
          // Paginated response aanenkil results edukkunnu.
          // Allenkil direct array response edukkunnu.
          const list = Array.isArray(response.data?.results)
            ? response.data.results
            : Array.isArray(response.data)
              ? response.data
              : [];

          // Members list state-il store cheyyunnu.
          setMembers(list);

          // Total members count use cheythu total pages calculate cheyyunnu.
          if (response.data?.count !== undefined) {
            setTotalPages(
              Math.max(1, Math.ceil(response.data.count / PAGE_SIZE)),
            );
          }

          // Previous error message clear cheyyunnu.
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          // Backend error message display cheyyunnu.
          setError(err.response?.data?.detail || "Unable to fetch members.");
        }
      } finally {
        if (!ignore) {
          // Loading complete aakumbol false aakkunnu.
          setLoading(false);
        }
      }
    };

    loadMembers();

    // Component unmount aakumbol request result ignore cheyyunnu.
    return () => {
      ignore = true;
    };
  }, [page, reloadKey]);

  // Member delete cheyyanulla function.
  const handleDelete = async (id) => {
    // Delete cheyyunnathinu munpu confirmation chodikkunnu.
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?",
    );

    if (!confirmDelete) return;

    try {
      // Selected member backend-il ninnum delete cheyyunnu.
      await API.delete(`members/${id}/`);

      alert("Member deleted successfully!");

      // Current page-il oru member mathram undenkil previous page-lekku pokunnu.
      if (members.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        // Current page members list reload cheyyunnu.
        setReloadKey((prev) => prev + 1);
      }
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      alert("Unable to delete member");
    }
  };

  // Members data load aakunna samayam loading message display cheyyunnu.
  if (loading) {
    return (
      <div>
        <h2>Loading members...</h2>
      </div>
    );
  }

  return (
    <div>
      <h2>Members Management</h2>

      {/* Error undenkil display cheyyunnu. */}
      {error && <p>{error}</p>}

      {/* Members details table-il display cheyyunnu. */}
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Phone Number</th>
            <th>Email</th>
            <th>Address</th>
            <th>Membership Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {/* Oro member details table row aayi display cheyyunnu. */}
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.id}</td>
              <td>{member.name}</td>
              <td>{member.phone_number}</td>
              <td>{member.email}</td>
              <td>{member.address}</td>
              <td>{member.membership_date}</td>

              <td>
                {/* Selected member details edit cheyyan. */}
                <Link to={`/members/edit/${member.id}`}>
                  <button className="edit-btn">Edit</button>
                </Link>

                {/* Selected member delete cheyyan. */}
                <button
                  style={{ backgroundColor: "red" }}
                  className="delete-btn"
                  onClick={() => handleDelete(member.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Members illenkil message display cheyyunnu. */}
      {members.length === 0 && <p>No members found.</p>}

      {/* Pagination buttons. */}
      <div style={{ marginTop: "15px" }}>
        {/* Previous page-lekku pokan. */}
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>

        {/* Next page-lekku pokan. */}
        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Members;
