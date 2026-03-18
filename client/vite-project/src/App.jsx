import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/message")
      .then((res) => res.json()) // response is come in string format, so we need to convert it into json format
      .then((data) => setMessage(data.message)); // data is come in json format, so we need to access the message property of the data object and set it to the message state
  }, []);

  return (
    <>
      <h1>Welcome to New frontend wordl</h1>
      <h2>data = {message}</h2>

    </>
  );
}

export default App
