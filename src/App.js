import React, { useState, useEffect, useRef } from "react";

function App() {
  const [time, setTime] = useState(0); // elapsed time (in seconds)
  const [isRunning, setIsRunning] = useState(false); // toggle stopwatch
  const [target, setTarget] = useState(10); // target time for sound
  const intervalRef = useRef(null); // store interval ID

  // ✅ useEffect to handle timer logic
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    // Cleanup on unmount
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  // ✅ Trigger sound when target time reached
  useEffect(() => {
    if (time === target && target > 0) {
      const audio = new Audio("https://www.soundjay.com/button/beep-07.wav");
      audio.play().catch(() => console.log("🔊 Beep! Target time reached"));
    }
  }, [time, target]);

  // ✅ Reset stopwatch
  const resetTimer = () => {
    setTime(0);
    setIsRunning(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>⏱️ React Stopwatch</h1>

      <h2 style={styles.time}>{time} s</h2>

      <div style={styles.buttons}>
        <button
          style={styles.btn}
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
        >
          Start
        </button>
        <button
          style={styles.btn}
          onClick={() => setIsRunning(false)}
          disabled={!isRunning}
        >
          Stop
        </button>
        <button style={styles.btn} onClick={resetTimer}>
          Reset
        </button>
      </div>

      <div style={styles.inputContainer}>
        <label>🎯 Target Time (seconds): </label>
        <input
          type="number"
          value={target}
          onChange={(e) => setTarget(Number(e.target.value))}
          min="1"
          style={styles.input}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    marginTop: "50px",
  },
  title: {
    color: "#2c3e50",
  },
  time: {
    fontSize: "48px",
    color: "#27ae60",
  },
  buttons: {
    margin: "20px",
  },
  btn: {
    padding: "10px 20px",
    margin: "0 5px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "#3498db",
    color: "white",
    fontSize: "16px",
  },
  inputContainer: {
    marginTop: "20px",
  },
  input: {
    width: "80px",
    padding: "5px",
    fontSize: "16px",
    marginLeft: "5px",
  },
};

export default App;
