import { useState, useEffect } from "react";
import API from "./Api";

function BorrowHistory() {
  // Borrow history records store cheyyan state create cheyyunnu.
  const [history, setHistory] = useState([]);

  // Data load aakunna samayam check cheyyan.
  const [loading, setLoading] = useState(true);

  // Error message store cheyyan.
  const [error, setError] = useState("");

  // Component load aakumbol borrow history fetch cheyyunnu.
  useEffect(() => {
    // Backend borrow API-lekku GET request ayakkunnu.
    API.get("borrows/")
      .then((response) => {
        // Backend response paginated aanenkil results edukkunnu.
        // Allenkil complete response data use cheyyunnu.
        const list = Array.isArray(response.data?.results)
          ? response.data.results
          : Array.isArray(response.data)
            ? response.data
            : [];

        // Borrow history records state-il store cheyyunnu.
        setHistory(list);

        // Error message clear cheyyunnu.
        setError("");
      })
      .catch((error) => {
        // API request fail aayal error console-il display cheyyunnu.
        console.log(error.response?.data || error);

        // Error message display cheyyunnu.
        setError(
          error.response?.data?.detail || "Unable to fetch borrow history.",
        );
      })
      .finally(() => {
        // API request complete aakumbol loading false aakkunnu.
        setLoading(false);
      });
  }, []);

  // Data load aakunna samayam loading message display cheyyunnu.
  if (loading) {
    return <h2>Loading borrow history...</h2>;
  }

  return (
    <div>
      <h2>Borrow History</h2>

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
          </tr>
        </thead>

        <tbody>
          {/* Borrow history-il oro record-um table row aayi display cheyyunnu. */}
          {history.map((borrow) => (
            <tr key={borrow.id}>
              <td>{borrow.id}</td>
              <td>{borrow.member}</td>
              <td>{borrow.book}</td>
              <td>{borrow.borrow_date}</td>

              {/* Return date illenkil Not Returned display cheyyunnu. */}
              <td>{borrow.return_date || "Not Returned"}</td>

              <td>{borrow.status}</td>
            </tr>
          ))}

          {/* History records illenkil message display cheyyunnu. */}
          {history.length === 0 && (
            <tr>
              <td colSpan="6">No borrow history found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowHistory;
