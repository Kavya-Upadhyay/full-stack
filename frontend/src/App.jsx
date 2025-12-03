import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API_URL);
      setItems(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load items");
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      setError("");
      await axios.post(API_URL, { name });
      setName("");
      fetchItems();
    } catch (err) {
      console.error(err);
      setError("Failed to add item");
    }
  };

  const deleteItem = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/${id}`);
      // reload list
      fetchItems();
    } catch (err) {
      console.error(err);
      setError("Failed to delete item");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "sans-serif",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h1>Full Stack Exam App</h1>
        <p style={{ color: "#555" }}>
          Simple CRUD: Create, list and delete items stored in MongoDB.
        </p>

        <form onSubmit={addItem} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Enter item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              padding: "8px",
              width: "70%",
              marginRight: "8px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "8px 16px",
              borderRadius: "4px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </form>

        {loading && <p>Loading items...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {items.length === 0 && !loading ? (
          <p>No items yet. Add one above.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {items.map((item) => (
              <li
                key={item._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: "1px solid #eee",
                }}
              >
                <span>{item.name}</span>
                <button
                  onClick={() => deleteItem(item._id)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
