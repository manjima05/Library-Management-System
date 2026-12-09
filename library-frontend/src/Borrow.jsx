import { useState, useEffect } from "react";
import API from "./Api";

function Borrow() {
  // Borrow records store cheyyan state create cheyyunnu.
  const [borrows, setBorrows] = useState([]);

  // Data load aakumbol loading state.
  const [loading, setLoading] = useState(true);

  // Backend error message store cheyyan.
  const [error, setError] = useState("");

  // Login cheytha user role edukkunnu.
  const role = localStorage.getItem("role");

  // Component load aakumbol borrow records fetch cheyyunnu.
  useEffect(() => {
    fetchBorrows();
  }, []);

  // Backend-il ninn borrow records fetch cheyyanulla function.
  const fetchBorrows = async () => {
    try {
      // Backend borrow API-lekku GET request ayakkunnu.
      const response = await API.get("borrows/");

      // Backend response paginated aanenkil results edukkunnu.
      // Allenkil direct response data use cheyyunnu.
      const list = Array.isArray(response.data?.results)
        ? response.data.results
        : Array.isArray(response.data)
          ? response.data
          : [];

      // Borrow records state-il store cheyyunnu.
      setBorrows(list);

      // Error message clear cheyyunnu.
      setError("");
    } catch (error) {
      // API request fail aayal error console-il display cheyyunnu.
      console.log("Fetch Error:", error.response?.data || error);

      // Error message display cheyyunnu.
      setError(
        error.response?.data?.detail || "Unable to fetch borrow records.",
      );
    } finally {
      // API request complete aakumbol loading false aakkunnu.
      setLoading(false);
    }
  };

  // Borrowed book return cheyyanulla function.
  const handleReturn = async (id) => {
    // Admin return cheyyunnath prevent cheyyunnu.
    if (role !== "member") return;

    // Book return cheyyunnathinu munpu confirmation chodikkunnu.
    const confirmReturn = window.confirm(
      "Are you sure you want to return this book?",
    );

    // User Cancel click cheythal function stop cheyyunnu.
    if (!confirmReturn) return;

    try {
      // Selected borrow record return cheyyan POST request ayakkunnu.
      await API.post(`borrows/${id}/return_book/`);

      // Return success message display cheyyunnu.
      alert("Book returned successfully!");

      // Updated borrow records veendum fetch cheyyunnu.
      fetchBorrows();
    } catch (error) {
      // Backend error console-il display cheyyunnu.
      console.log(error.response?.data || error);

      // Return fail aayal message display cheyyunnu.
      alert(error.response?.data?.detail || "Unable to return book.");
    }
  };

  // Data load aakunna samayam loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading borrow records...</h2>;
  }

  return (
    <div>
      <h2>{role === "admin" ? "Borrow Management" : "My Borrowings"}</h2>

      {/* Member-inu mathram new borrow record add cheyyanulla link. */}
      {role === "member" && (
        <a href="/borrow/add">
          <button>Add Borrow</button>
        </a>
      )}

      {/* Error undenkil display cheyyunnu. */}
      {error && <p>{error}</p>}

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Member</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Return Date</th>
            <th>Status</th>

            {/* Member-inu mathram Action column display cheyyunnu. */}
            {role === "member" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {/* Borrows array-il oro record-inum table row create cheyyunnu. */}
          {borrows.map((borrow) => (
            <tr key={borrow.id}>
              <td>{borrow.id}</td>
              <td>{borrow.member}</td>
              <td>{borrow.book}</td>
              <td>{borrow.borrow_date}</td>

              {/* Return date illenkil dash display cheyyunnu. */}
              <td>{borrow.return_date || "-"}</td>

              <td>{borrow.status}</td>

              {/* Member-inu mathram Return Book button display cheyyunnu. */}
              {role === "member" && (
                <td>
                  {/* Book Borrowed status-il aanenkil Return button display cheyyunnu. */}
                  {borrow.status === "Borrowed" && (
                    <button onClick={() => handleReturn(borrow.id)}>
                      Return Book
                    </button>
                  )}

                  {/* Already returned aanenkil message display cheyyunnu. */}
                  {borrow.status === "Returned" && <span>Returned</span>}
                </td>
              )}
            </tr>
          ))}

          {/* Borrow records empty aanenkil message display cheyyunnu. */}
          {borrows.length === 0 && (
            <tr>
              <td colSpan={role === "member" ? "7" : "6"}>
                No borrow records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Borrow;
