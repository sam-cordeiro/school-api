import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('Hello from React!');

  useEffect(() => {
    async function fetchWeather() {
      try {
        const response = await fetch('http://localhost:5000/weatherforecast');
        if (!response.ok) throw new Error('Fetch failed');
        const data = await response.json();
        setMessage(`Loaded ${data.length} forecasts from API`);
      } catch {
        setMessage('React app running. API not reachable.');
      }
    }

    fetchWeather();
  }, []);

  return (
    <div className="app-container">
      <h1>{message}</h1>
      <p>This is your new React frontend project.</p>
    </div>
  );
}

export default App;
