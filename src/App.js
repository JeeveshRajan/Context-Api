import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";

function App() {
  const [users, setUsers] = useState([]); // Store all users
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state
  const [search, setSearch] = useState(""); // Search query

  // ✅ Fetch data on load
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // ✅ Filter users by name (case-insensitive)
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Conditional Rendering
  if (loading) return <h2 style={styles.msg}>Loading users...</h2>;
  if (error) return <h2 style={styles.msg}>❌ {error}</h2>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👥 User Profiles</h1>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      {/* Display Users */}
      <div style={styles.grid}>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              email={user.email}
              city={user.address.city}
            />
          ))
        ) : (
          <p style={styles.msg}>No users found 😕</p>
        )}
      </div>
    </div>
  );
}

// ✅ Inline styles
const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    color: "#2980b9",
  },
  input: {
    padding: "10px",
    width: "250px",
    marginBottom: "20px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  msg: {
    color: "#555",
  },
};

export default App;
