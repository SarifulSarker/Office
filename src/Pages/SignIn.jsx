import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SignIn = () => {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    
    navigate("/")
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sign In</h2>

      <div style={{ marginTop: "15px" }}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "10px", width: "250px", marginBottom: "10px" }}
        />
        <br />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px", width: "250px" }}
        />
        <br /><br />

        <button 
          onClick={handleLogin}
          style={{
            padding: "10px 20px",
            background: "green",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </div>
    </div>
  )
}

export default SignIn
