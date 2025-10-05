import React, { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch quote function
  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();
      setQuote(data);
    } catch (error) {
      console.log("Error fetching quote:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch first quote + auto-refresh every 30 seconds
  useEffect(() => {
    fetchQuote(); // First load
    const interval = setInterval(fetchQuote, 30000); // Every 30s
    return () => clearInterval(interval); // Cleanup
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>✨ Daily Quote Generator ✨</h1>

      {/* Show loader or quote */}
      {loading ? (
        <div style={styles.loader}>Fetching quote...</div>
      ) : (
        <div style={styles.quoteBox}>
          <p style={styles.quoteText}>"{quote?.content}"</p>
          <p style={styles.author}>— {quote?.author}</p>
        </div>
      )}

      <button onClick={fetchQuote} style={styles.button}>
        Get New Quote
      </button>
      <p style={{ fontSize: "13px", marginTop: "20px", color: "#888" }}>
        Auto-refreshes every 30 seconds ⏳
      </p>
    </div>
  );
}

// ✅ Inline styles
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #6dd5fa, #2980b9)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "30px",
    transition: "all 0.5s ease",
  },
  title: {
    marginBottom: "20px",
  },
  quoteBox: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: "25px 30px",
    borderRadius: "10px",
    marginBottom: "20px",
    maxWidth: "600px",
    animation: "fadeIn 0.6s ease",
  },
  quoteText: {
    fontSize: "20px",
    fontStyle: "italic",
  },
  author: {
    marginTop: "10px",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#fff",
    color: "#2980b9",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  loader: {
    fontStyle: "italic",
    color: "#eee",
    fontSize: "18px",
  },
};

export default App;
