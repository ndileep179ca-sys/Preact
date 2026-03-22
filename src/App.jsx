import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState("Loading...");

useEffect(() => {
  fetch('/api/message')
    .then((res) => {
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }
      return res.json();
    })
    .then((data) => setMessage(data.text))
    .catch((err) => {
      console.error("Fetch error:", err);
      setMessage("Error: " + err.message);
    });
}, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Backend Connection Test</h1>
      <p>Message from Server: <strong>{message}</strong></p>
    </div>
  )
}

export default App