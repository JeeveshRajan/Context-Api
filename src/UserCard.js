import React from "react";

function UserCard({ name, email, city }) {
  return (
    <div style={styles.card}>
      <h3 style={{ color: "#2c3e50" }}>{name}</h3>
      <p>
        <strong>Email:</strong> {email}
      </p>
      <p>
        <strong>City:</strong> {city}
      </p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#ecf0f1",
    padding: "15px",
    margin: "10px",
    borderRadius: "8px",
    width: "250px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
};

export default UserCard;
