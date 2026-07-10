import React from 'react'
import { useState } from 'react'
const App = () => {
  const [company, setCompany] = useState("");
  const [answer, setAnswer] = useState("");
  const handleSubmit = async () => {
    const response = await fetch("http://localhost:5000/ask", {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },

      body: JSON.stringify({

        company

      })

    });
    const data = await response.json();

    setAnswer(data.answer);
  }
  return (

    <div>

      <h1>Investment Research Agent</h1>

      <input

        type="text"

        value={company}

        onChange={(e) => setCompany(e.target.value)}

        placeholder="Enter Company"

      />

      <button onClick={handleSubmit}>

        Analyze

      </button>

      <ReactMarkdown>

        {answer}

      </ReactMarkdown>

    </div>

  )
}

export default App